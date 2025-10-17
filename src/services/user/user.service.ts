import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import { convertToISO } from '@/lib/date';
import { formDataToObject } from '@/lib/form-data';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo, s3Repo } from '@/repositories';
import { userSchema } from '@/schemas';
import { createServerFn } from '@tanstack/react-start';
import { hash } from 'bcryptjs';
import { z } from 'zod';
import { PBAC, localeMiddleware } from '../middlewares';

export const createUser = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('user.add')])
	.validator((data: FormData) => {
		return formDataToObject(data, userSchema.CreateUserRequest);
	})
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.user.checkDuplicateUsername(
				payload.applicationAccess.username,
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'applicationAccess.username',
							messages: [t.m_username_already_taken()],
						},
					],
				});
			}

			const role = await postgresRepo.role.getRoleById(
				payload.applicationAccess.roleId,
			);
			if (!role) {
				throw httpErrors.badRequest({ message: t.m_role_not_found() });
			}

			const passwordHash = await hash(payload.applicationAccess.password, 10);

			if (payload.basicInfo.birthDate) {
				const isoDate = convertToISO(payload.basicInfo.birthDate);
				if (!isoDate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.birthDate',
								messages: [t.m_birth_date_invalid_format()],
							},
						],
					});
				}

				payload.basicInfo.birthDate = isoDate;
			}

			const profileImageUrl = payload.basicInfo.profileImage
				? await s3Repo.userProfileImage.uploadFile(payload.basicInfo.profileImage)
				: null;

			let userId = 0;

			await db.transaction(async (tx) => {
				userId = await postgresRepo.user.createUser(
					{
						...payload.basicInfo,
						profileImageUrl,
						...payload.applicationAccess,
						passwordHash,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				await postgresRepo.userRole.createUserRole(
					{
						userId,
						roleId: payload.applicationAccess.roleId,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				if (payload.businessLocationIds.length > 0) {
					await postgresRepo.userBusinessLocation.bulkCreateUserBusinessLocations(
						payload.businessLocationIds.map((locationId) => {
							return {
								userId,
								businessLocationId: locationId,
								createdBy: session.userId.toString(),
							};
						}),
						tx,
					);
				}

				await postgresRepo.userSale.createUserSale(
					{
						userId,
						...payload.sale,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				if (payload.socialMedias.length > 0) {
					await postgresRepo.userSocialMedia.bulkCreateUserSocialMedias(
						payload.socialMedias.map((socialMedia) => ({
							userId,
							...socialMedia,
							createdBy: session.userId.toString(),
						})),
						tx,
					);
				}

				await postgresRepo.userPayroll.createUserPayroll(
					{
						userId,
						...payload.payroll,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				await postgresRepo.userHrm.createUserHrm(
					{
						userId,
						...payload.hrm,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				await postgresRepo.userPreference.createUserPreference(
					{
						userId,
						createdBy: session.userId.toString(),
					},
					tx,
				);
			});

			const res: userSchema.CreateUserResponse = { userId };

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getUserById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('user.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: userId } }) => {
		try {
			const user = await postgresRepo.user.getUserById(userId);
			if (!user) {
				throw httpErrors.notFound({
					message: t.m_user_not_found(),
				});
			}

			const profileImageUrl = user.profileImageUrl
				? await s3Repo.userProfileImage.getUrl(user.profileImageUrl)
				: null;

			const role = await postgresRepo.role.getRoleByUserId(userId);
			if (!role) {
				throw httpErrors.notFound({
					message: t.m_user_role_not_found(),
				});
			}

			const businessLocations = user.isAllowAllBusinessLocations
				? await postgresRepo.businessLocation.getAllBusinessLocations()
				: await postgresRepo.businessLocation.getBusinessLocationsByUserId(userId);

			const sales = await postgresRepo.userSale.getUserSaleByUserId(userId);
			if (!sales) {
				throw httpErrors.notFound({
					message: t.m_user_sales_not_found(),
				});
			}

			const socialMedias =
				await postgresRepo.userSocialMedia.getUserSocialMediasByUserId(userId);

			const payroll =
				await postgresRepo.userPayroll.getUserPayrollByUserId(userId);
			if (!payroll) {
				throw httpErrors.notFound({
					message: t.m_user_payroll_not_found(),
				});
			}

			const hrm = await postgresRepo.userHrm.getUserHrmByUserId(userId);
			if (!hrm) {
				throw httpErrors.notFound({
					message: t.m_user_hrm_not_found(),
				});
			}

			const preference =
				await postgresRepo.userPreference.getUserPreferenceByUserId(userId);
			if (!preference) {
				throw httpErrors.notFound({
					message: t.m_user_preference_not_found(),
				});
			}

			const { username, passwordHash, ...basicInfo } = user;

			const userDetail: userSchema.UserDetail = {
				basicInfo: {
					...basicInfo,
					profileImageUrl,
				},
				applicationAccess: {
					username: username,
					password: '********',
					roleId: role.id,
					roleName: role.name,
					isActive: user.isActive,
				},
				businessLocations: businessLocations,
				sales,
				socialMedias,
				payroll,
				hrm,
				preference,
			};

			return userDetail;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getUserList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('user.view')])
	.validator(userSchema.GetListUserRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.user.getUserList(params);

			await Promise.all(
				data.users.map(async (user) => {
					user.profileImageUrl = user.profileImageUrl
						? await s3Repo.userProfileImage.getUrl(user.profileImageUrl)
						: null;
				}),
			);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateUser = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('user.edit')])
	.validator((data: FormData) => {
		return formDataToObject(data, userSchema.UpdateUserRequest);
	})
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const user = await postgresRepo.user.getUserById(payload.basicInfo.id);
			if (!user) {
				throw httpErrors.notFound({ message: t.m_user_not_found() });
			}

			if (user.username !== payload.applicationAccess.username) {
				const isDuplicate = await postgresRepo.user.checkDuplicateUsername(
					payload.applicationAccess.username,
				);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'applicationAccess.username',
								messages: [t.m_username_already_taken()],
							},
						],
					});
				}
			}

			const role = await postgresRepo.role.getRoleById(
				payload.applicationAccess.roleId,
			);
			if (!role) {
				throw httpErrors.badRequest({ message: t.m_user_role_not_found() });
			}

			const profileImageUrl = payload.basicInfo.profileImage
				? await s3Repo.userProfileImage.uploadFile(payload.basicInfo.profileImage)
				: user.profileImageUrl;

			const { password, roleId, ...applicationAccess } = payload.applicationAccess;
			const passwordHash = password ? await hash(password, 10) : undefined;

			if (payload.basicInfo.birthDate) {
				const isoDate = convertToISO(payload.basicInfo.birthDate);
				if (!isoDate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.birthDate',
								messages: [t.m_birth_date_invalid_format()],
							},
						],
					});
				}

				payload.basicInfo.birthDate = isoDate;
			}

			await db.transaction(async (tx) => {
				await postgresRepo.user.updateUserById(
					payload.basicInfo.id,
					{
						...payload.basicInfo,
						profileImageUrl,
						...applicationAccess,
						...(passwordHash && { passwordHash }),
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);
				await postgresRepo.userRole.updateByUserId(
					{
						userId: payload.basicInfo.id,
						roleId,
						createdBy: session.userId,
					},
					tx,
				);

				await postgresRepo.userBusinessLocation.bulkDeleteUserBusinessLocationsByUserId(
					payload.basicInfo.id,
					tx,
				);
				if (payload.businessLocationIds.length > 0) {
					await postgresRepo.userBusinessLocation.bulkCreateUserBusinessLocations(
						payload.businessLocationIds.map((locationId) => {
							return {
								userId: payload.basicInfo.id,
								businessLocationId: locationId,
								createdBy: session.userId.toString(),
							};
						}),
						tx,
					);
				}

				await postgresRepo.userSale.updateUserSaleByUserId(
					payload.basicInfo.id,
					{
						...payload.sale,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.userSocialMedia.bulkDeleteUserSocialMediasByUserId(
					payload.basicInfo.id,
					tx,
				);
				if (payload.socialMedias.length > 0) {
					await postgresRepo.userSocialMedia.bulkCreateUserSocialMedias(
						payload.socialMedias.map((socialMedia) => ({
							userId: payload.basicInfo.id,
							...socialMedia,
							createdBy: session.userId.toString(),
						})),
						tx,
					);
				}

				await postgresRepo.userPayroll.updateUserPayrollByUserId(
					payload.basicInfo.id,
					{
						...payload.payroll,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.userHrm.updateUserHrmByUserId(
					payload.basicInfo.id,
					{
						...payload.hrm,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.userPreference.updateUserPreferenceByUserId(
					payload.basicInfo.id,
					{
						...payload.preference,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteUserById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('user.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: userId } }) => {
		try {
			const user = await postgresRepo.user.getUserById(userId);
			if (!user) {
				throw httpErrors.notFound({ message: t.m_user_not_found() });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.userPreference.deleteUserPreferenceByUserId(userId, tx);
				await postgresRepo.userHrm.deleteUserHrmByUserId(userId, tx);
				await postgresRepo.userPayroll.deleteUserPayrollByUserId(userId, tx);
				await postgresRepo.userSocialMedia.bulkDeleteUserSocialMediasByUserId(
					userId,
					tx,
				);
				await postgresRepo.userSale.deleteUserSaleByUserId(userId, tx);
				await postgresRepo.userBusinessLocation.bulkDeleteUserBusinessLocationsByUserId(
					userId,
					tx,
				);

				await postgresRepo.userRole.deleteUserRolesByUserId(userId, tx);
				await postgresRepo.user.deleteUserById(userId, tx);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
