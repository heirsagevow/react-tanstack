import { t } from '@/integrations/translate';
import { isInvoiceLayoutDesign } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const invoiceLayout = z.object({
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
	design: z
		.string({
			invalid_type_error: t.m_design_invalid_string(),
			required_error: t.m_design_required(),
		})
		.refine(isInvoiceLayoutDesign, {
			message: t.m_design_invalid(),
		}),
	generalSettings: z.record(z.any()),
	fieldsCustomerDetails: z.record(z.any()),
	fieldsToBeShownInLocationAddress: z.record(z.any()),
	fieldsForCommunicationDetails: z.record(z.any()),
	fieldsForTaxDetails: z.record(z.any()),
	productSettings: z.record(z.any()),
	typesOfServiceModuleSettings: z.record(z.any()),
	restaurantModuleSettings: z.record(z.any()),
	creditNoteOrSellReturnDetails: z.record(z.any()),
	isDefault: z.boolean({
		invalid_type_error: t.m_is_default_invalid_boolean(),
		required_error: t.m_is_default_required(),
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

export type InvoiceLayout = z.infer<typeof invoiceLayout>;

export const InvoiceLayoutListItem = invoiceLayout
	.pick({
		id: true,
		name: true,
		isDefault: true,
	})
	.extend({
		businessLocations: z.array(
			z.object({
				id: z.number(),
				name: z.string(),
			}),
		),
	});

export type InvoiceLayoutListItem = z.infer<typeof InvoiceLayoutListItem>;

export const CreateInvoiceLayoutRequest = invoiceLayout.pick({
	name: true,
	design: true,
	generalSettings: true,
	fieldsCustomerDetails: true,
	fieldsToBeShownInLocationAddress: true,
	fieldsForCommunicationDetails: true,
	fieldsForTaxDetails: true,
	productSettings: true,
	typesOfServiceModuleSettings: true,
	restaurantModuleSettings: true,
	creditNoteOrSellReturnDetails: true,
	isDefault: true,
});

export type CreateInvoiceLayoutRequest = z.infer<
	typeof CreateInvoiceLayoutRequest
>;

export const CreateInvoiceLayoutResponse = z.object({
	invoiceLayoutId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateInvoiceLayoutResponse = z.infer<
	typeof CreateInvoiceLayoutResponse
>;

export const GetListInvoiceLayoutRequest = paginationSchema.PaginationRequest;

export type GetListInvoiceLayoutRequest = z.infer<
	typeof GetListInvoiceLayoutRequest
>;

export const GetListInvoiceLayoutResponse = z.object({
	invoiceLayouts: z.array(InvoiceLayoutListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListInvoiceLayoutResponse = z.infer<
	typeof GetListInvoiceLayoutResponse
>;

export const UpdateInvoiceLayoutRequest = CreateInvoiceLayoutRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdateInvoiceLayoutRequest = z.infer<
	typeof UpdateInvoiceLayoutRequest
>;
