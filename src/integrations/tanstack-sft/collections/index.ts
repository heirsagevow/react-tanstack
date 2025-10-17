import AuthCollection from './auth.collection';
import ContactCollection from './contact/contact.collection';
import CustomerGroupCollection from './contact/customer-group.collection';
import CustomerCollection from './contact/customer.collection';
import SupplierCollection from './contact/supplier.collection';
import DepartmentCollection from './hrm/department.collection';
import DesignationCollection from './hrm/designation.collection';
import HrmCollection from './hrm/hrm.collection';
import PaymentAccountTypeCollection from './payment-account/payment-account-type.collection';
import PaymentAccountCollection from './payment-account/payment-account.collection';
import ProductBrandCollection from './product/product-brand.collection';
import ProductCategoryCollection from './product/product-category.collection';
import SellingPriceGroupCollection from './product/product-selling-price-group.collection';
import ProductSubCategoryCollection from './product/product-sub-category.collection';
import ProductUnitCollection from './product/product-unit.collection';
import ProductVariantCollection from './product/product-variant.collection';
import ProductWarrantyCollection from './product/product-warranty.collection';
import ProductCollection from './product/product.collection';
import BarcodeSettingCollection from './setting/barcode-setting.collection';
import BusinessLocationCollection from './setting/business-location.collection';
import BusinessSettingCollection from './setting/business-setting.collection';
import InvoiceLayoutCollection from './setting/invoice-layout.collection';
import InvoiceSchemeCollection from './setting/invoice-scheme.collection';
import ModifierSetCollection from './setting/modifier-set.collection';
import PrinterSettingCollection from './setting/printer-setting.collection';
import SettingCollection from './setting/setting.collection';
import TableCollection from './setting/table.collection';
import TaxGroupCollection from './setting/tax-group.collection';
import TaxRateCollection from './setting/tax-rate.collection';
import TypeOfServiceCollection from './setting/type-of-service.collection';
import PermissionCollection from './user/permission.collection';
import ProfileCollection from './user/profile.collection';
import RoleCollection from './user/role.collection';
import SalesCommissionAgentCollection from './user/sales-commission-agent.collection';
import UserCollection from './user/user.collection';

export interface PayloadTemplate {
	name: string;
	data: any; // JSON data
}

export interface CollectionItem {
	name: string;
	description?: string;
	requiresAuth?: boolean;
	responseFormat?: string;
	requestType?: 'json' | 'form-data'; // Added params support
	dataSchema?: any; // Zod schema
	serverFunction: any; // The server function import
	templates?: PayloadTemplate[]; // Static templates
}

export interface Collection {
	name: string;
	parent?: string; // Parent collection name for hierarchical display
	items: CollectionItem[];
}

export const COLLECTIONS: Collection[] = [
	AuthCollection,
	UserCollection,
	ProfileCollection,
	RoleCollection,
	PermissionCollection,
	SalesCommissionAgentCollection,
	ContactCollection,
	CustomerCollection,
	SupplierCollection,
	CustomerGroupCollection,
	ProductCollection,
	ProductBrandCollection,
	ProductCategoryCollection,
	ProductSubCategoryCollection,
	ProductVariantCollection,
	ProductWarrantyCollection,
	ProductUnitCollection,
	SellingPriceGroupCollection,
	PaymentAccountCollection,
	PaymentAccountTypeCollection,
	SettingCollection,
	BusinessSettingCollection,
	BusinessLocationCollection,
	InvoiceLayoutCollection,
	InvoiceSchemeCollection,
	BarcodeSettingCollection,
	PrinterSettingCollection,
	TaxRateCollection,
	TaxGroupCollection,
	TableCollection,
	ModifierSetCollection,
	TypeOfServiceCollection,
	HrmCollection,
	DesignationCollection,
	DepartmentCollection,
];

export const getAllCollections = () => COLLECTIONS;

export const getCollectionByName = (name: string) =>
	COLLECTIONS.find((collection) => collection.name === name);

export const getAllItems = (): CollectionItem[] =>
	COLLECTIONS.flatMap((collection) => collection.items);

export const getCollectionHierarchy = () => {
	const parentCollections = COLLECTIONS.filter(
		(collection) => !collection.parent,
	);
	const childCollections = COLLECTIONS.filter((collection) => collection.parent);

	return parentCollections.map((parent) => ({
		...parent,
		children: childCollections.filter((child) => child.parent === parent.name),
	}));
};
