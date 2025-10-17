import {
	isBarcodeType,
	isNumeric,
	isProductType,
	isSellingPriceType,
} from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const Product = z.object({
	id: z.number().int().min(1, ''),
	name: z.string().min(1, ''),
	sku: z.string().nullable(),
	barcodeType: z.string().min(1, '').refine(isBarcodeType, {
		message: '',
	}),
	description: z.string().nullable(),
	brandId: z.number().nullable(),
	brandName: z.string().nullable(),
	categoryId: z.number().nullable(),
	categoryName: z.string().nullable(),
	subCategoryId: z.number().nullable(),
	subCategoryName: z.string().nullable(),
	unitId: z.number().int().min(1, ''),
	unitName: z.string().nullable(),
	unitShortName: z.string().nullable(),
	weightPerUnit: z.string().nullable().refine(isNumeric, { message: '' }),
	businessLocationId: z.number().nullable(),
	businessLocationName: z.string().nullable(),
	warrantyId: z.number().nullable(),
	warrantyName: z.string().nullable(),
	warranty: z.string().nullable(),
	isManageStock: z.boolean(),
	allertQuantity: z.number().nullable(),
	productImageUrl: z.string().nullable(),
	productImage: z.instanceof(File).nullable(),
	productBrochureImageUrl: z.string().nullable(),
	productBrochureImage: z.instanceof(File).nullable(),
	isNotForSale: z.boolean(),
	applicableTaxId: z.number().nullable(),
	sellingPriceTaxType: z.string().refine(isSellingPriceType, {
		message: '',
	}),
	productType: z.string().refine(isProductType, {
		message: '',
	}),
	dppExcTax: z.string().nullable().refine(isNumeric, { message: '' }),
	dppIncTax: z.string().nullable().refine(isNumeric, { message: '' }),
	marginPercentage: z.string().nullable().refine(isNumeric, { message: '' }),
	defaultSellingPrice: z.string().nullable().refine(isNumeric, { message: '' }),
	isActive: z.boolean(),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type Product = z.infer<typeof Product>;

export const ProductTypeVariable = z.object({
	id: z.number().int().min(1, ''),
	productId: z.number().int().min(1, ''),
	productVariantId: z.number().int().min(1, ''),
	productVariantName: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
});

export type ProductTypeVariable = z.infer<typeof ProductTypeVariable>;

export const ProductTypeVariableValue = z.object({
	id: z.number().int().min(1, ''),
	productTypeVariableId: z.number().int().min(1, ''),
	productVariantValueId: z.number().int().min(1, ''),
	productVariantValueName: z.string().nullable(),
	subSku: z.string().nullable(),
	dppExcTax: z.string().refine(isNumeric, { message: '' }),
	dppIncTax: z.string().refine(isNumeric, { message: '' }),
	marginPercentage: z.string().refine(isNumeric, { message: '' }),
	dspExcTax: z.string().refine(isNumeric, { message: '' }),
	imageUrl: z.string().nullable(),
	image: z.instanceof(File).nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
});

export type ProductTypeVariableValue = z.infer<typeof ProductTypeVariableValue>;

export const ProductTypeCombos = z.object({
	id: z.number().int().min(1, ''),
	productId: z.number().int().min(1, ''),
	selectedProductId: z.number().int().min(1, ''),
	productName: z.string().nullable(),
	quantity: z.string().nullable().refine(isNumeric, { message: '' }),
	unitId: z.number().int().min(1, ''),
	unitName: z.string().nullable(),
	purchasePriceExcTax: z.string().nullable().refine(isNumeric, { message: '' }),
	totalAmountExcTax: z.string().nullable().refine(isNumeric, { message: '' }),
	createdBy: z.string(),
	createdAt: z.date(),
});

export type ProductTypeCombos = z.infer<typeof ProductTypeCombos>;

export const ProductBusinessLocation = z.object({
	id: z.number().int().min(1, ''),
	productId: z.number().int().min(1, ''),
	businessLocationId: z.number().int().min(1, ''),
	businessLocationName: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
});

export type ProductBusinessLocation = z.infer<typeof ProductBusinessLocation>;

export const ProductListItem = Product.pick({
	id: true,
	name: true,
	brandId: true,
	brandName: true,
	sku: true,
	productImageUrl: true,
	isNotForSale: true,
	isActive: true,
});

export type ProductListItem = z.infer<typeof ProductListItem>;

export const ProductRelatedUnit = z.object({
	id: z.number().int().min(1, ''),
	productId: z.number().int().min(1, ''),
	productName: z.string().nullable(),
	unitId: z.number().int().min(1, ''),
	unitName: z.string().nullable(),
	unitShortName: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
});

export type ProductRelatedUnit = z.infer<typeof ProductRelatedUnit>;

export const ProductDetail = z.object({
	basicInfo: Product,
	relatedUnits: z.array(ProductRelatedUnit),
	businessLocations: z.array(ProductBusinessLocation),
	variables: z.array(
		ProductTypeVariable.extend({
			values: z.array(ProductTypeVariableValue),
		}),
	),
	combos: z.array(ProductTypeCombos),
});

export type ProductDetail = z.infer<typeof ProductDetail>;

// ==============================================

export const CreateProductBasicInfoRequest = Product.pick({
	name: true,
	sku: true,
	barcodeType: true,
	description: true,
	brandId: true,
	categoryId: true,
	subCategoryId: true,
	unitId: true,
	weightPerUnit: true,
	warrantyId: true,
	isManageStock: true,
	allertQuantity: true,
	isActive: true,
})
	.extend({
		relatedUnitIds: z.array(z.number()),
		businessLocationIds: z.array(z.number()),
	})
	.refine(
		(data) => {
			if (data.isManageStock) {
				return data.allertQuantity !== null;
			}
			return true;
		},
		{
			path: ['allertQuantity'],
			message: 'Allert Quantity is required',
		},
	);

export type CreateProductBasicInfoRequest = z.infer<
	typeof CreateProductBasicInfoRequest
>;

export const CreateProductImageRequest = Product.pick({
	productImage: true,
	productBrochureImage: true,
}).extend({
	productImageUrl: z.string().nullable().optional(),
	productBrochureImageUrl: z.string().nullable().optional(),
});

export type CreateProductImageRequest = z.infer<
	typeof CreateProductImageRequest
>;

export const CreateProductTypePricingRequest = Product.pick({
	isNotForSale: true,
	applicableTaxId: true,
	sellingPriceTaxType: true,
	productType: true,
	dppExcTax: true,
	dppIncTax: true,
	marginPercentage: true,
	defaultSellingPrice: true,
}).extend({
	variables: z.array(
		ProductTypeVariable.pick({ productVariantId: true }).extend({
			id: z.number().nullable().optional(),
			values: z.array(
				ProductTypeVariableValue.pick({
					productVariantValueId: true,
					productVariantValueName: true,
					subSku: true,
					dppIncTax: true,
					dppExcTax: true,
					marginPercentage: true,
					dspExcTax: true,
					image: true,
				}).extend({
					productTypeVariableId: z.number().nullable().optional(),
					imageUrl: z.string().nullable().optional(),
				}),
			),
		}),
	),
	combos: z.array(
		ProductTypeCombos.omit({
			purchasePriceExcTax: true,
			totalAmountExcTax: true,
			createdBy: true,
			createdAt: true,
		}).extend({
			imageUrl: z.string().nullable().optional(),
		}),
	),
});

export type CreateProductTypePricingRequest = z.infer<
	typeof CreateProductTypePricingRequest
>;

export const CreateProductRequest = z.object({
	basicInfo: CreateProductBasicInfoRequest,
	images: CreateProductImageRequest,
	typePricing: CreateProductTypePricingRequest,
});

export type CreateProductRequest = z.infer<typeof CreateProductRequest>;

export const CreateProductResponse = z.object({
	productId: z.number(),
});

export type CreateProductResponse = z.infer<typeof CreateProductResponse>;

export const GetListProductRequest = paginationSchema.PaginationRequest.extend({
	productType: z.string().nullable().optional(),
	categoryId: z.number().nullable().optional(),
	unitId: z.number().nullable().optional(),
	applicableTaxId: z.number().nullable().optional(),
	brandId: z.number().nullable().optional(),
	businessLocationId: z.number().nullable().optional(),
	isActive: z.boolean().nullable().optional(),
	isNotForSale: z.boolean().nullable().optional(),
	search: z.string().nullable().optional(),
});

export type GetListProductRequest = z.infer<typeof GetListProductRequest>;
