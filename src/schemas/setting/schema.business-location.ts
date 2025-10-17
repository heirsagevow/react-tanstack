import { t } from '@/integrations/translate';
import { isPhoneNumber } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const BusinessLocation = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	name: z
		.string({
			invalid_type_error: t.m_name_invalid_string(),
			required_error: t.m_name_required(),
		})
		.min(1, t.m_name_required()),
	email: z
		.string({
			invalid_type_error: t.m_email_invalid_string(),
		})
		.email(t.m_email_invalid_format())
		.nullable(),
	phoneNumber: z
		.string({
			invalid_type_error: t.m_phone_number_invalid_string(),
		})
		.nullable()
		.refine(isPhoneNumber, {
			message: t.m_phone_number_invalid_format(),
		}),
	website: z
		.string({
			invalid_type_error: t.m_website_invalid_string(),
		})
		.url(t.m_website_invalid())
		.nullable(),
	country: z
		.string({
			invalid_type_error: t.m_country_invalid_string(),
			required_error: t.m_country_required(),
		})
		.min(1, t.m_country_required()),
	state: z
		.string({
			invalid_type_error: t.m_state_invalid_string(),
			required_error: t.m_state_required(),
		})
		.min(1, t.m_state_required()),
	city: z
		.string({
			invalid_type_error: t.m_city_invalid_string(),
			required_error: t.m_city_required(),
		})
		.min(1, t.m_city_required()),
	zipCode: z
		.string({
			invalid_type_error: t.m_zip_code_invalid_string(),
			required_error: t.m_zip_code_required(),
		})
		.min(1, t.m_zip_code_required()),
	landmark: z
		.string({
			invalid_type_error: t.m_landmark_invalid_string(),
		})
		.nullable(),
	invoiceSchemaId: z
		.number({
			invalid_type_error: t.m_invoice_scheme_id_invalid_number(),
		})
		.nullable(),
	posInvoiceLayoutId: z
		.number({
			invalid_type_error: t.m_pos_invoice_layout_id_invalid_number(),
		})
		.nullable(),
	saleInvoiceLayoutId: z
		.number({
			invalid_type_error: t.m_sale_invoice_layout_id_invalid_number(),
		})
		.nullable(),
	defaultSellingPriceGroupId: z
		.number({
			invalid_type_error: t.m_default_selling_price_group_id_invalid_number(),
		})
		.nullable(),
	posScreenFeaturedProducts: z
		.string({
			invalid_type_error: t.m_pos_screen_featured_products_invalid_string(),
		})
		.nullable(),
	paymentOptions: z
		.array(
			z.object({
				paymentMethod: z.string({
					invalid_type_error: t.m_payment_method_invalid_string(),
					required_error: t.m_payment_method_required(),
				}),
				isEnable: z.boolean({
					invalid_type_error: t.m_is_enable_invalid_boolean(),
					required_error: t.m_is_enable_required(),
				}),
				defaultAccount: z.number({
					invalid_type_error: t.m_default_account_invalid_number(),
					required_error: t.m_default_account_required(),
				}),
			}),
		)
		.default([]),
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

export type BusinessLocation = z.infer<typeof BusinessLocation>;

export const BusinessLocationListItem = BusinessLocation.pick({
	id: true,
	name: true,
	country: true,
	state: true,
	city: true,
	isActive: true,
});

export type BusinessLocationListItem = z.infer<typeof BusinessLocationListItem>;

// ==============================================

export const CreateBusinessLocationBasicInfoRequest = BusinessLocation.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateBusinessLocationBasicInfoRequest = z.infer<
	typeof CreateBusinessLocationBasicInfoRequest
>;

export const CreateBusinessLocationRequest = z.object({
	basicInfo: CreateBusinessLocationBasicInfoRequest,
});

export type CreateBusinessLocationRequest = z.infer<
	typeof CreateBusinessLocationRequest
>;

export const CreateBusinessLocationResponse = z.object({
	businessLocationId: z.number({
		invalid_type_error: t.m_business_location_id_invalid_number(),
	}),
});

export type CreateBusinessLocationResponse = z.infer<
	typeof CreateBusinessLocationResponse
>;

export const GetListBusinessLocationRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListBusinessLocationRequest = z.infer<
	typeof GetListBusinessLocationRequest
>;

export const GetListBusinessLocationResponse = z.object({
	businessLocations: z.array(BusinessLocationListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListBusinessLocationResponse = z.infer<
	typeof GetListBusinessLocationResponse
>;

export const UpdateBusinessLocationBasicInfoRequest = BusinessLocation.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateBusinessLocationBasicInfoRequest = z.infer<
	typeof UpdateBusinessLocationBasicInfoRequest
>;

export const UpdateBusinessLocationRequest = z.object({
	basicInfo: UpdateBusinessLocationBasicInfoRequest,
});

export type UpdateBusinessLocationRequest = z.infer<
	typeof UpdateBusinessLocationRequest
>;
