import {
	bloodTypes,
	citizenships,
	genders,
	getRandom,
	maritalStatuses,
	prefixs,
	religions,
} from '@/data/data';
import { userSchema } from '@/schemas';
import {
	createUser,
	deleteUserById,
	getUserById,
	getUserList,
	updateUser,
} from '@/services/user/user.service';
import { faker } from '@faker-js/faker';
import { z } from 'zod';

const UserCollection = {
	name: 'User',
	items: [
		{
			name: 'Create User',
			description: 'Create a new user',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'form-data' as const,
			dataSchema: userSchema.CreateUserRequest,
			serverFunction: createUser,
			templates: [
				{
					name: 'New Valid User',
					data: {
						basicInfo: {
							prefix: getRandom(prefixs),
							firstName: faker.person.firstName(),
							lastName: faker.person.lastName(),
							email: faker.internet.email(),
							emailVerified: false,
							phoneNumber: '081321321321',
							profileImage: null,
							idProofName: null,
							idProofNumber: null,
							gender: getRandom(genders),
							religion: getRandom(religions),
							birthPlace: faker.location.city(),
							birthDate: '2001-05-15',
							bloodType: getRandom(bloodTypes),
							maritalStatus: getRandom(maritalStatuses),
							citizenship: getRandom(citizenships),
							alternatePhoneNumber: '08123123123',
							residentialAddress: faker.location.streetAddress(),
							originalAddress: faker.location.streetAddress(),
							isAllowAllBusinessLocations: true,
						},
						applicationAccess: {
							username: faker.internet.username(),
							isActive: true,
							password: faker.internet.password(),
							roleId: 1,
						},
						businessLocationIds: [],
						sale: {
							salesCommissionPercentage: faker.number
								.int({ min: 0, max: 100 })
								.toString(),
							maxSalesDiscountPercentage: faker.number
								.int({ min: 0, max: 100 })
								.toString(),
							isAllowSelectedContact: true,
						},
						socialMedias: [
							{
								socialMedia: 'instagram',
								url: `https://instagram.com/${faker.internet.username()}`,
							},
						],
						payroll: {
							bankName: 'Bank ABC',
							bankAccount: faker.finance.accountNumber(10),
							bankAccountHolder: faker.person.fullName(),
							bankBranchName: faker.location.city(),
							taxID: faker.string.numeric(10),
						},
						hrm: {
							departmentId: 1,
							designationId: 1,
						},
					},
				},
			],
		},
		{
			name: 'Get User By Id',
			description: 'Get user details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getUserById,
		},
		{
			name: 'Get User List',
			description: 'Get paginated list of users',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: userSchema.GetListUserRequest,
			serverFunction: getUserList,
		},
		{
			name: 'Update User',
			description: 'Update an existing user',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'form-data' as const,
			dataSchema: userSchema.UpdateUserRequest,
			serverFunction: updateUser,
			templates: [
				{
					name: 'Update User - Full Data',
					data: {
						basicInfo: {
							id: 2, // User ID to update
							prefix: getRandom(prefixs),
							firstName: faker.person.firstName(),
							lastName: faker.person.lastName(),
							email: faker.internet.email(),
							emailVerified: true,
							phoneNumber: '081987654321',
							profileImage: null,
							idProofName: 'KTP',
							idProofNumber: '1234567890123456',
							gender: getRandom(genders),
							religion: getRandom(religions),
							birthPlace: faker.location.city(),
							birthDate: '1990-03-20',
							bloodType: getRandom(bloodTypes),
							maritalStatus: getRandom(maritalStatuses),
							citizenship: getRandom(citizenships),
							alternatePhoneNumber: '08198765432',
							residentialAddress: faker.location.streetAddress(),
							originalAddress: faker.location.streetAddress(),
							isAllowAllBusinessLocations: false,
						},
						applicationAccess: {
							username: faker.internet.username(),
							isActive: true,
							password: faker.internet.password(),
							roleId: 1,
						},
						businessLocationIds: [1, 2],
						sale: {
							salesCommissionPercentage: faker.number
								.int({ min: 5, max: 15 })
								.toString(),
							maxSalesDiscountPercentage: faker.number
								.int({ min: 10, max: 25 })
								.toString(),
							isAllowSelectedContact: false,
						},
						socialMedias: [
							{
								socialMedia: 'facebook',
								url: `https://facebook.com/${faker.internet.username()}`,
							},
							{
								socialMedia: 'linkedin',
								url: `https://linkedin.com/in/${faker.internet.username()}`,
							},
						],
						payroll: {
							bankName: 'Bank XYZ',
							bankAccount: faker.finance.accountNumber(12),
							bankAccountHolder: faker.person.fullName(),
							bankBranchName: faker.location.city(),
							taxID: faker.string.numeric(15),
						},
						hrm: {
							departmentId: 2,
							designationId: 3,
						},
						preference: {
							language: 'id',
						},
					},
				},
				{
					name: 'Update User - Minimal Changes',
					data: {
						basicInfo: {
							id: 2, // Different user ID
							prefix: 'Mr.',
							firstName: 'John',
							lastName: 'Updated',
							email: 'john.updated@example.com',
							emailVerified: true,
							phoneNumber: '081234567890',
							profileImage: null,
							idProofName: null,
							idProofNumber: null,
							gender: 'male',
							religion: 'islam',
							birthPlace: 'Jakarta',
							birthDate: '1985-01-01',
							bloodType: 'O',
							maritalStatus: 'married',
							citizenship: 'indonesia',
							alternatePhoneNumber: null,
							residentialAddress: 'Jl. Sudirman No. 123',
							originalAddress: 'Jl. Sudirman No. 123',
							isAllowAllBusinessLocations: true,
						},
						applicationAccess: {
							username: 'john.updated',
							isActive: true,
							password: 'newpassword123',
							roleId: 1,
						},
						businessLocationIds: [],
						sale: {
							salesCommissionPercentage: '10',
							maxSalesDiscountPercentage: '20',
							isAllowSelectedContact: true,
						},
						socialMedias: [],
						payroll: {
							bankName: 'Bank Mandiri',
							bankAccount: '1234567890',
							bankAccountHolder: 'John Updated',
							bankBranchName: 'Jakarta Pusat',
							taxID: '123456789012345',
						},
						hrm: {
							departmentId: 1,
							designationId: 1,
						},
						preference: {
							language: 'en',
						},
					},
				},
			],
		},
		{
			name: 'Delete User',
			description: 'Delete a user by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteUserById,
		},
	],
};

export default UserCollection;
