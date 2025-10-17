import type { designationSchema } from '@/schemas';
import { Q_DESIGNATION_LIST } from './designation.key';
import {
	getDesignationById,
	getDesignationList,
	getDesignationOptions,
} from './designation.service';

export const designationListQueryOpts = (
	params: designationSchema.GetListDesignationRequest,
) => ({
	queryKey: [Q_DESIGNATION_LIST, params],
	queryFn: () => getDesignationList({ data: params }),
});

export const designationDetailQueryOpts = (id: number | string) => ({
	enabled: !!id,
	queryKey: [Q_DESIGNATION_LIST, id],
	queryFn: () => getDesignationById({ data: { id: Number(id) } }),
});

export const designationOptionsQueryOpts = () => ({
	queryKey: [Q_DESIGNATION_LIST],
	queryFn: () => getDesignationOptions(),
});
