import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import { convertToISO } from '@/lib/date';
import { formDataToObject } from '@/lib/form-data';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo, s3Repo } from '@/repositories';
import { profileSchema } from '@/schemas';
import { SessionProtection, localeMiddleware } from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { hash } from 'bcryptjs';

export const getProfile = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async ({ context: { session } }) => {
		try {
			const userId = session.userId;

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

			const userProfile: profileSchema.Profile = {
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
				preference: preference,
			};

			return userProfile;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProfile = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, SessionProtection])
	.validator((data: FormData) => {
		return formDataToObject(data, profileSchema.UpdateProfileRequest);
	})
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const user = await postgresRepo.user.getUserById(session.userId);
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
					session.userId,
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
						userId: session.userId,
						roleId,
						createdBy: session.userId,
					},
					tx,
				);

				await postgresRepo.userBusinessLocation.bulkDeleteUserBusinessLocationsByUserId(
					session.userId,
					tx,
				);
				if (payload.businessLocationIds.length > 0) {
					await postgresRepo.userBusinessLocation.bulkCreateUserBusinessLocations(
						payload.businessLocationIds.map((locationId) => {
							return {
								userId: session.userId,
								businessLocationId: locationId,
								createdBy: session.userId.toString(),
							};
						}),
						tx,
					);
				}

				await postgresRepo.userSale.updateUserSaleByUserId(
					session.userId,
					{
						...payload.sale,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.userSocialMedia.bulkDeleteUserSocialMediasByUserId(
					session.userId,
					tx,
				);
				if (payload.socialMedias.length > 0) {
					await postgresRepo.userSocialMedia.bulkCreateUserSocialMedias(
						payload.socialMedias.map((socialMedia) => ({
							userId: session.userId,
							...socialMedia,
							createdBy: session.userId.toString(),
						})),
						tx,
					);
				}

				await postgresRepo.userPayroll.updateUserPayrollByUserId(
					session.userId,
					{
						...payload.payroll,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.userHrm.updateUserHrmByUserId(
					session.userId,
					{
						...payload.hrm,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.userPreference.updateUserPreferenceByUserId(
					session.userId,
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
