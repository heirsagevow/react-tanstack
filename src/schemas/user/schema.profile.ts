import { z } from 'zod';
import { BusinessLocation } from '../setting/schema.business-location';
import {
	ApplicationAccess,
	BasicInfo,
	CreateUserApplicationAccessRequest,
	CreateUserHrmRequest,
	CreateUserPayrollRequest,
	CreateUserSaleRequest,
	CreateUserSocialMediaRequest,
	UpdateUserBasicInfoRequest,
	UserHrm,
	UserPayroll,
	UserPreference,
	UserSale,
	UserSocialMedia,
} from './schema.user';

export const Profile = z.object({
	basicInfo: BasicInfo,
	applicationAccess: ApplicationAccess,
	businessLocations: z.array(BusinessLocation),
	sales: UserSale,
	socialMedias: z.array(UserSocialMedia),
	payroll: UserPayroll,
	hrm: UserHrm,
	preference: UserPreference,
});

export type Profile = z.infer<typeof Profile>;

export const UpdateProfileRequest = z.object({
	basicInfo: UpdateUserBasicInfoRequest.omit({
		id: true,
	}),
	applicationAccess: CreateUserApplicationAccessRequest,
	businessLocationIds: z.array(z.number()),
	sale: CreateUserSaleRequest,
	socialMedias: z.array(CreateUserSocialMediaRequest),
	payroll: CreateUserPayrollRequest,
	hrm: CreateUserHrmRequest,
	preference: UserPreference,
});

export type UpdateProfileRequest = z.infer<typeof UpdateProfileRequest>;
