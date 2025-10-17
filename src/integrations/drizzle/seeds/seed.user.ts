import { hash } from 'bcryptjs';
import type { Executor } from '../db';
import * as userSchema from '../schemas/user';

export async function insertSuperadmin(tx: Executor) {
	try {
		console.log('Insert superadmin...');

		await tx.insert(userSchema.users).values({
			username: 'erp.superadmin',
			prefix: 'mr',
			firstName: 'ERP',
			lastName: 'Superadmin',
			email: 'erp.superadmin@gmail.com',
			emailVerified: false,
			phoneNumber: '081234567890',
			profileImageUrl: null,
			idProofName: null,
			idProofNumber: null,
			gender: 'male',
			religion: 'islam',
			bloodType: 'o',
			birthPlace: 'Jakarta',
			birthDate: '1990-01-01',
			maritalStatus: 'single',
			citizenship: 'indonesia',
			alternatePhoneNumber: null,
			residentialAddress: 'Jl. Example No. 123, Jakarta',
			originalAddress: null,
			passwordHash: await hash('Pwd2025!', 10),
			isAllowAllBusinessLocations: true,
			isActive: true,
			createdBy: 'system',
		});

		await tx.insert(userSchema.userSales).values({
			userId: 1,
			createdBy: 'system',
		});

		await tx.insert(userSchema.userSocialMedias).values({
			userId: 1,
			socialMedia: 'instagram',
			link: 'https://www.instagram.com/erp.superadmin',
			createdBy: 'system',
		});

		await tx.insert(userSchema.userPayrolls).values({
			userId: 1,
			createdBy: 'system',
		});

		await tx.insert(userSchema.userHrms).values({
			userId: 1,
			createdBy: 'system',
		});

		await tx.insert(userSchema.userPreferences).values({
			userId: 1,
			preferences: {
				language: 'en',
			},
			createdBy: 'system',
		});

		await console.log('Insert users successfully');
	} catch (e) {
		console.error('Failed to users permissions', e);
	}
}
