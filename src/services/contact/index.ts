import { customerKey, customerMutation, customerQuery } from './customer';
import {
	customerGroupKey,
	customerGroupMutation,
	customerGroupQuery,
} from './customer-group';
import { supplierKey, supplierMutation, supplierQuery } from './supplier';

export const contactKey = {
	supplier: supplierKey,
	customer: customerKey,
	customerGroup: customerGroupKey,
};

export const contactQuery = {
	supplier: supplierQuery,
	customer: customerQuery,
	customerGroup: customerGroupQuery,
};

export const contactMutation = {
	supplier: supplierMutation,
	customer: customerMutation,
	customerGroup: customerGroupMutation,
};
