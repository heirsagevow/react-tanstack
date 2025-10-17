import { z } from 'zod';

export const ProductSellingPrice = z.object({
	id: z.number().optional(),
	productId: z.number().min(1, ''),
	sellingPriceGroupId: z.number().min(1, ''),
	price: z.number().min(0, 'Price must be greater than or equal to 0'),
	createdBy: z.string().optional(),
	createdAt: z.date().optional(),
	updatedBy: z.string().optional(),
	updatedAt: z.date().optional(),
});

export type ProductSellingPrice = z.infer<typeof ProductSellingPrice>;

export const ProductSellingPriceListItem = z.object({
	id: z.number().optional(),
	productId: z.number(),
	productSku: z.string().optional(),
	productName: z.string().optional(),
	sellingPriceGroupId: z.number(),
	sellingPriceGroupName: z.string().optional(),
	price: z.number(),
	createdBy: z.string().optional(),
	createdAt: z.date().optional(),
	updatedBy: z.string().optional(),
	updatedAt: z.date().optional(),
});

export type ProductSellingPriceListItem = z.infer<
	typeof ProductSellingPriceListItem
>;

export const CreateProductSellingPriceRequest = ProductSellingPrice.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductSellingPriceRequest = z.infer<
	typeof CreateProductSellingPriceRequest
>;

export const CreateProductSellingPriceResponse = z.object({
	productSellingPriceId: z.number(),
});

export type CreateProductSellingPriceResponse = z.infer<
	typeof CreateProductSellingPriceResponse
>;

export const GetListProductSellingPriceRequest = z.object({});

export type GetListProductSellingPriceRequest = z.infer<
	typeof GetListProductSellingPriceRequest
>;

export const GetListProductSellingPriceResponse = z.object({
	productSellingPrices: z.array(ProductSellingPriceListItem),
});

export type GetListProductSellingPriceResponse = z.infer<
	typeof GetListProductSellingPriceResponse
>;

export const UpdateProductSellingPriceRequest = ProductSellingPrice.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
}).extend({
	id: z.number(),
});

export type UpdateProductSellingPriceRequest = z.infer<
	typeof UpdateProductSellingPriceRequest
>;
