import { brandKey, brandMutation, brandQuery } from './brand';
import { categoryKey, categoryMutation, categoryQuery } from './category';
import * as key from './product.key';
import * as mutation from './product.mutation';
import * as query from './product.query';
import {
	subCategoryKey,
	subCategoryMutation,
	subCategoryQuery,
} from './sub-category';
import { unitKey, unitMutation, unitQuery } from './unit';
import { variantKey, variantMutation, variantQuery } from './variant';
import { warrantyKey, warrantyMutation, warrantyQuery } from './warranty';
import { sellingPriceGroupKey, sellingPriceGroupMutation, sellingPriceGroupQuery } from './selling-price-group';
import { productSellingPriceKey, productSellingPriceMutation, productSellingPriceQuery } from './product-selling-price';

export const productKey = {
	...key,
	brand: brandKey,
	warranty: warrantyKey,
	category: categoryKey,
	subCategory: subCategoryKey,
	unit: unitKey,
	variant: variantKey,
	sellingPriceGroup: sellingPriceGroupKey,
	productSellingPrice: productSellingPriceKey,
};

export const productQuery = {
	...query,
	brand: brandQuery,
	warranty: warrantyQuery,
	category: categoryQuery,
	subCategory: subCategoryQuery,
	unit: unitQuery,
	variant: variantQuery,
	sellingPriceGroup: sellingPriceGroupQuery,
	productSellingPrice: productSellingPriceQuery,
};

export const productMutation = {
	...mutation,
	brand: brandMutation,
	warranty: warrantyMutation,
	category: categoryMutation,
	subCategory: subCategoryMutation,
	unit: unitMutation,
	variant: variantMutation,
	sellingPriceGroup: sellingPriceGroupMutation,
	productSellingPrice: productSellingPriceMutation,
};
