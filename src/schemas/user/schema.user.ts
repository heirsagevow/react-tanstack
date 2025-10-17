import { t } from '@/integrations/translate';
import {
	isBloodType,
	isCitizenship,
	isGender,
	isMaritalStatus,
	isNumeric,
	isPhoneNumber,
	isPrefix,
	isReligion,
} from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';
import { BusinessLocation } from '../setting/schema.business-location';

export const User = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	username: z
		.string({
			invalid_type_error: t.m_username_invalid_string(),
			required_error: t.m_username_required(),
		})
		.min(3, t.m_username_minimal_character({ count: 3 })),
	prefix: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable()
		.refine(isPrefix, {
			message: t.m_prefix_invalid(),
		}),
	firstName: z
		.string({
			invalid_type_error: t.m_first_name_invalid_string(),
			required_error: t.m_first_name_required(),
		})
		.min(1, t.m_first_name_required()),
	lastName: z
		.string({
			invalid_type_error: t.m_last_name_invalid_string(),
		})
		.nullable(),
	email: z
		.string({
			invalid_type_error: t.m_email_invalid_string(),
			required_error: t.m_email_required(),
		})
		.email(t.m_email_invalid_format()),
	emailVerified: z.boolean({
		invalid_type_error: t.m_email_verified_invalid_boolean(),
		required_error: t.m_email_verified_required(),
	}),
	phoneNumber: z
		.string({
			invalid_type_error: t.m_phone_number_invalid_string(),
		})
		.nullable()
		.refine(isPhoneNumber, {
			message: t.m_phone_number_invalid_format(),
		}),
	profileImageUrl: z
		.string({
			invalid_type_error: t.m_profile_image_url_invalid_string(),
		})
		.nullable(),
	profileImage: z.instanceof(File).nullable(),
	idProofName: z
		.string({
			invalid_type_error: t.m_id_proof_name_invalid_string(),
		})
		.nullable(),
	idProofNumber: z
		.string({
			invalid_type_error: t.m_id_proof_number_invalid_string(),
		})
		.nullable(),
	gender: z
		.string({
			invalid_type_error: t.m_gender_invalid_string(),
		})
		.nullable()
		.refine(isGender, {
			message: t.m_gender_invalid(),
		}),
	religion: z
		.string({
			invalid_type_error: t.m_religion_invalid_string(),
		})
		.nullable()
		.refine(isReligion, {
			message: t.m_religion_invalid(),
		}),
	birthPlace: z
		.string({
			invalid_type_error: t.m_birth_place_invalid_string(),
		})
		.nullable(),
	birthDate: z
		.string({
			invalid_type_error: t.m_birth_date_invalid_string(),
		})
		.nullable(),
	bloodType: z
		.string({
			invalid_type_error: t.m_blood_type_invalid_string(),
		})
		.nullable()
		.refine(isBloodType, {
			message: t.m_blood_type_invalid(),
		}),
	maritalStatus: z
		.string({
			invalid_type_error: t.m_marital_status_invalid_string(),
		})
		.nullable()
		.refine(isMaritalStatus, {
			message: t.m_marital_status_invalid(),
		}),
	citizenship: z
		.string({
			invalid_type_error: t.m_citizenship_invalid_string(),
		})
		.nullable()
		.refine(isCitizenship, {
			message: t.m_citizenship_invalid(),
		}),
	alternatePhoneNumber: z
		.string({
			invalid_type_error: t.m_alternate_phone_number_invalid_string(),
		})
		.nullable()
		.refine(isPhoneNumber, {
			message: t.m_alternate_phone_number_invalid_format(),
		}),
	residentialAddress: z
		.string({
			invalid_type_error: t.m_residential_address_invalid_string(),
		})
		.nullable(),
	originalAddress: z
		.string({
			invalid_type_error: t.m_original_address_invalid_string(),
		})
		.nullable(),
	passwordHash: z.string({
		invalid_type_error: t.m_password_hashed_invalid_string(),
		required_error: t.m_password_hashed_required(),
	}),
	isAllowAllBusinessLocations: z.boolean({
		invalid_type_error: t.m_is_allow_all_business_locations_invalid_boolean(),
		required_error: t.m_is_allow_all_business_locations_required(),
	}),
	isActive: z.boolean({
		invalid_type_error: t.m_is_active_invalid_boolean(),
		required_error: t.m_is_active_required(),
	}),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type User = z.infer<typeof User>;

export const UserListItem = User.pick({
	id: true,
	username: true,
	email: true,
	firstName: true,
	lastName: true,
	profileImageUrl: true,
	isActive: true,
}).extend({
	roleId: z
		.number({
			invalid_type_error: t.m_role_id_invalid_number(),
		})
		.int(t.m_role_id_invalid_number())
		.nullable(),
	roleName: z
		.string({
			invalid_type_error: t.m_role_name_invalid_string(),
		})
		.nullable(),
});

export type UserListItem = z.infer<typeof UserListItem>;

export const BasicInfo = User.omit({
	username: true,
	passwordHash: true,
	profileImage: true,
});

export type BasicInfo = z.infer<typeof BasicInfo>;

export const ApplicationAccess = z.object({
	username: z
		.string({
			invalid_type_error: t.m_username_invalid_string(),
			required_error: t.m_username_required(),
		})
		.min(3, t.m_username_minimal_character({ count: 3 })),
	password: z
		.string({
			invalid_type_error: t.m_password_invalid_string(),
			required_error: t.m_password_required(),
		})
		.min(8, t.m_password_minimal_character({ count: 8 })),
	roleId: z.number({
		invalid_type_error: t.m_role_id_invalid_number(),
		required_error: t.m_role_id_required(),
	}),
	roleName: z.string({
		invalid_type_error: t.m_role_name_invalid_string(),
		required_error: t.m_role_name_required(),
	}),
	isActive: z.boolean({
		invalid_type_error: t.m_is_active_invalid_boolean(),
		required_error: t.m_is_active_required(),
	}),
});

export type ApplicationAccess = z.infer<typeof ApplicationAccess>;

export const UserSale = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	userId: z
		.number({
			invalid_type_error: t.m_user_id_invalid_number(),
			required_error: t.m_user_id_required(),
		})
		.int(t.m_user_id_invalid_int())
		.min(1, t.m_user_id_required()),
	salesCommissionPercentage: z
		.string({
			invalid_type_error: t.m_sales_commission_percentage_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, {
			message: t.m_sales_commission_percentage_invalid_numeric(),
		}),
	maxSalesDiscountPercentage: z
		.string({
			invalid_type_error: t.m_sales_discount_percentage_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, {
			message: t.m_sales_discount_percentage_invalid_numeric(),
		}),
	isAllowSelectedContact: z
		.boolean({
			invalid_type_error: t.m_is_allow_selected_contact_invalid_boolean(),
			required_error: t.m_is_allow_selected_contact_required(),
		})
		.default(false),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type UserSale = z.infer<typeof UserSale>;

export const UserSocialMedia = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	userId: z
		.number({
			invalid_type_error: t.m_user_id_invalid_number(),
			required_error: t.m_user_id_required(),
		})
		.int(t.m_user_id_invalid_int())
		.min(1, t.m_user_id_required()),
	socialMedia: z
		.string({
			invalid_type_error: t.m_social_media_invalid_string(),
			required_error: t.m_social_media_required(),
		})
		.min(1, t.m_social_media_required()),
	link: z
		.string({
			invalid_type_error: t.m_link_invalid_string(),
		})
		.nullable(),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
});

export type UserSocialMedia = z.infer<typeof UserSocialMedia>;

export const UserPayroll = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	userId: z
		.number({
			invalid_type_error: t.m_user_id_invalid_number(),
			required_error: t.m_user_id_required(),
		})
		.int(t.m_user_id_invalid_int())
		.min(1, t.m_user_id_required()),
	bankName: z
		.string({
			invalid_type_error: t.m_bank_name_invalid_string(),
		})
		.nullable(),
	bankAccount: z
		.string({
			invalid_type_error: t.m_bank_account_invalid_string(),
		})
		.nullable(),
	bankAccountHolder: z
		.string({
			invalid_type_error: t.m_bank_account_holder_invalid_string(),
		})
		.nullable(),
	bankBranchName: z
		.string({
			invalid_type_error: t.m_bank_branch_name_invalid_string(),
		})
		.nullable(),
	taxID: z
		.string({
			invalid_type_error: t.m_tax_id_invalid_string(),
		})
		.nullable(),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type UserPayroll = z.infer<typeof UserPayroll>;

export const UserHrm = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	userId: z
		.number({
			invalid_type_error: t.m_user_id_invalid_number(),
			required_error: t.m_user_id_required(),
		})
		.int(t.m_user_id_invalid_int())
		.min(1, t.m_user_id_required()),
	departmentId: z
		.number({
			invalid_type_error: t.m_department_id_invalid_number(),
		})
		.nullable(),
	designationId: z
		.number({
			invalid_type_error: t.m_designation_id_invalid_number(),
		})
		.nullable(),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type UserHrm = z.infer<typeof UserHrm>;

export const UserPreference = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	userId: z
		.number({
			invalid_type_error: t.m_user_id_invalid_number(),
			required_error: t.m_user_id_required(),
		})
		.int(t.m_user_id_invalid_int())
		.min(1, t.m_user_id_required()),
	preferences: z.record(z.any()),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type UserPreference = z.infer<typeof UserPreference>;

export const UserDetail = z.object({
	basicInfo: BasicInfo,
	applicationAccess: ApplicationAccess,
	businessLocations: z.array(BusinessLocation),
	sales: UserSale,
	socialMedias: z.array(UserSocialMedia),
	payroll: UserPayroll,
	hrm: UserHrm,
	preference: UserPreference,
});

export type UserDetail = z.infer<typeof UserDetail>;

// ==============================================

export const CreateUserBasicInfoRequest = User.omit({
	id: true,
	username: true,
	passwordHash: true,
	profileImageUrl: true,
	isActive: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateUserBasicInfoRequest = z.infer<
	typeof CreateUserBasicInfoRequest
>;

export const CreateUserApplicationAccessRequest = User.pick({
	username: true,
	isActive: true,
}).extend({
	password: z
		.string({
			invalid_type_error: t.m_password_invalid_string(),
			required_error: t.m_password_required(),
		})
		.min(8, t.m_password_minimal_character({ count: 8 })),
	roleId: z
		.number({
			invalid_type_error: t.m_role_id_invalid_number(),
			required_error: t.m_role_id_required(),
		})
		.min(1, t.m_role_id_required()),
});

export type CreateUserApplicationAccessRequest = z.infer<
	typeof CreateUserApplicationAccessRequest
>;

export const CreateUserSaleRequest = UserSale.omit({
	id: true,
	userId: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateUserSaleRequest = z.infer<typeof CreateUserSaleRequest>;

export const CreateUserSocialMediaRequest = UserSocialMedia.omit({
	id: true,
	userId: true,
	createdBy: true,
	createdAt: true,
});

export type CreateUserSocialMediaRequest = z.infer<
	typeof CreateUserSocialMediaRequest
>;

export const CreateUserPayrollRequest = UserPayroll.omit({
	id: true,
	userId: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateUserPayrollRequest = z.infer<typeof CreateUserPayrollRequest>;

export const CreateUserHrmRequest = UserHrm.omit({
	id: true,
	userId: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateUserHrmRequest = z.infer<typeof CreateUserHrmRequest>;

export const CreateUserRequest = z.object({
	basicInfo: CreateUserBasicInfoRequest,
	applicationAccess: CreateUserApplicationAccessRequest,
	businessLocationIds: z.array(z.number()),
	sale: CreateUserSaleRequest,
	socialMedias: z.array(CreateUserSocialMediaRequest),
	payroll: CreateUserPayrollRequest,
	hrm: CreateUserHrmRequest,
});

export type CreateUserRequest = z.infer<typeof CreateUserRequest>;

export const CreateUserResponse = z.object({
	userId: z
		.number({
			invalid_type_error: t.m_user_id_invalid_number(),
			required_error: t.m_user_id_required(),
		})
		.int(t.m_user_id_invalid_int())
		.min(1, t.m_user_id_required()),
});

export type CreateUserResponse = z.infer<typeof CreateUserResponse>;

export const GetListUserRequest = paginationSchema.PaginationRequest.extend({
	isActive: z
		.boolean({
			invalid_type_error: t.m_is_active_invalid_boolean(),
		})
		.nullable()
		.optional(),
	roleId: z
		.number({
			invalid_type_error: t.m_role_id_invalid_number(),
		})
		.nullable()
		.optional(),
});

export type GetListUserRequest = z.infer<typeof GetListUserRequest>;

export const GetListUserResponse = z.object({
	users: z.array(UserListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListUserResponse = z.infer<typeof GetListUserResponse>;

export const UpdateUserBasicInfoRequest = User.omit({
	username: true,
	passwordHash: true,
	profileImageUrl: true,
	isActive: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateUserBasicInfoRequest = z.infer<
	typeof UpdateUserBasicInfoRequest
>;

export const UpdateUserPreferenceRequest = UserPreference.omit({
	id: true,
	userId: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateUserPreferenceRequest = z.infer<
	typeof UpdateUserPreferenceRequest
>;

export const UpdateUserRequest = z.object({
	basicInfo: UpdateUserBasicInfoRequest,
	applicationAccess: CreateUserApplicationAccessRequest,
	businessLocationIds: z.array(z.number()),
	sale: CreateUserSaleRequest,
	socialMedias: z.array(CreateUserSocialMediaRequest),
	payroll: CreateUserPayrollRequest,
	hrm: CreateUserHrmRequest,
	preference: UpdateUserPreferenceRequest,
});

export type UpdateUserRequest = z.infer<typeof UpdateUserRequest>;
