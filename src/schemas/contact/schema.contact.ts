import { t } from '@/integrations/translate';
import {
	isContactCategory,
	isContactRelation,
	isNumeric,
	isPhoneNumber,
	isPrefix,
} from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const Contact = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	relation: z
		.string({
			invalid_type_error: t.m_relation_invalid_string(),
			required_error: t.m_relation_required(),
		})
		.refine(isContactRelation, {
			message: t.m_relation_invalid(),
		}),
	category: z
		.string({
			invalid_type_error: t.m_category_invalid_string(),
			required_error: t.m_category_required(),
		})
		.refine(isContactCategory, {
			message: t.m_category_invalid(),
		}),
	name: z
		.string({
			invalid_type_error: t.m_name_invalid_string(),
			required_error: t.m_name_required(),
		})
		.min(1, t.m_name_required()),
	codeName: z
		.string({
			invalid_type_error: t.m_code_name_invalid_string(),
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
	taxNumber: z
		.string({
			invalid_type_error: t.m_tax_number_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, { message: t.m_tax_number_invalid_numeric() }),
	openingBalance: z
		.string({
			invalid_type_error: t.m_opening_balance_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, { message: t.m_opening_balance_invalid_numeric() }),
	payTerm: z
		.string({
			invalid_type_error: t.m_payterm_invalid_string(),
		})
		.nullable(),
	creditLimit: z
		.string({
			invalid_type_error: t.m_credit_limit_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, { message: t.m_credit_limit_invalid_numeric() }),
	address: z
		.string({
			invalid_type_error: t.m_address_invalid_string(),
		})
		.nullable(),
	shippingAddress: z
		.string({
			invalid_type_error: t.m_shipping_address_invalid_string(),
		})
		.nullable(),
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

export type Contact = z.infer<typeof Contact>;

export const ContactListItem = Contact.pick({
	id: true,
	relation: true,
	category: true,
	name: true,
	codeName: true,
	isActive: true,
});

export type ContactListItem = z.infer<typeof ContactListItem>;

export const ContactPerson = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	contactId: z
		.number({
			invalid_type_error: t.m_contact_id_invalid_number(),
			required_error: t.m_contact_id_required(),
		})
		.int(t.m_contact_id_invalid_int())
		.min(1, t.m_contact_id_required()),
	prefix: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable()
		.refine(isPrefix, {
			message: t.m_prefix_invalid(),
		}),
	name: z
		.string({
			invalid_type_error: t.m_name_invalid_string(),
			required_error: t.m_name_required(),
		})
		.min(1, t.m_name_required()),
	email: z
		.string({
			invalid_type_error: t.m_email_invalid_string(),
			required_error: t.m_email_required(),
		})
		.email(t.m_email_invalid_format()),
	phoneNumber: z
		.string({
			invalid_type_error: t.m_phone_number_invalid_string(),
		})
		.refine(isPhoneNumber, {
			message: t.m_phone_number_invalid_format(),
		}),
	department: z
		.string({
			invalid_type_error: t.m_department_invalid_string(),
		})
		.nullable(),
	designation: z
		.string({
			invalid_type_error: t.m_designation_invalid_string(),
		})
		.nullable(),
	salesCommissionPercentage: z
		.string({
			invalid_type_error: t.m_sales_commission_percentage_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, {
			message: t.m_sales_commission_percentage_invalid_numeric(),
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

export type ContactPerson = z.infer<typeof ContactPerson>;

export const ContactDetail = z.object({
	basicInfo: Contact,
	contactPersons: z.array(ContactPerson),
});

export type ContactDetail = z.infer<typeof ContactDetail>;

// ==============================================

export const CreateContactBasicInfoRequest = Contact.omit({
	id: true,
	relation: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateContactBasicInfoRequest = z.infer<
	typeof CreateContactBasicInfoRequest
>;

export const CreateContactPersonRequest = ContactPerson.omit({
	id: true,
	contactId: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateContactPersonRequest = z.infer<
	typeof CreateContactPersonRequest
>;

export const CreateContactRequest = z.object({
	basicInfo: CreateContactBasicInfoRequest,
	contactPersons: z.array(CreateContactPersonRequest),
});

export type CreateContactRequest = z.infer<typeof CreateContactRequest>;

export const CreateContactResponse = z.object({
	contactId: z.number({
		invalid_type_error: t.m_contact_id_invalid_number(),
		required_error: t.m_contact_id_required(),
	}),
});

export type CreateContactResponse = z.infer<typeof CreateContactResponse>;

export const GetListContactRequest = paginationSchema.PaginationRequest.extend({
	category: z
		.string({
			invalid_type_error: t.m_category_invalid_string(),
		})
		.nullable()
		.optional(),
	isActive: z
		.boolean({
			invalid_type_error: t.m_is_active_invalid_boolean(),
		})
		.nullable()
		.optional(),
});

export type GetListContactRequest = z.infer<typeof GetListContactRequest>;

export const GetListContactResponse = z.object({
	contacts: z.array(ContactListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListContactResponse = z.infer<typeof GetListContactResponse>;

export const UpdateContactBasicInfoRequest = Contact.omit({
	relation: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateContactBasicInfoRequest = z.infer<
	typeof UpdateContactBasicInfoRequest
>;

export const UpdateContactPersonRequest = ContactPerson.omit({
	id: true,
	contactId: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
}).extend({
	id: z.number().int(),
});

export type UpdateContactPersonRequest = z.infer<
	typeof UpdateContactPersonRequest
>;

export const UpdateContactRequest = z.object({
	basicInfo: UpdateContactBasicInfoRequest,
	contactPersons: z.array(UpdateContactPersonRequest),
});

export type UpdateContactRequest = z.infer<typeof UpdateContactRequest>;

export const ImportContactRequest = z.object({
	file: z.instanceof(File).nullable(),
});

export type ImportContactRequest = z.infer<typeof ImportContactRequest>;
