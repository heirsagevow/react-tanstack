import type { departmentSchema } from '@/schemas';
import { Q_DEPARTMENT_LIST } from './department.key';
import {
	getDepartmentById,
	getDepartmentList,
	getDepartmentOptions,
} from './department.service';

export const departmentListQueryOpts = (
	params: departmentSchema.GetListDepartmentRequest,
) => ({
	queryKey: [Q_DEPARTMENT_LIST, params],
	queryFn: () => getDepartmentList({ data: params }),
});

export const departmentDetailQueryOpts = (id: number | string) => ({
	enabled: !!id,
	queryKey: [Q_DEPARTMENT_LIST, id],
	queryFn: () => getDepartmentById({ data: { id: Number(id) } }),
});

export const departmentOptionsQueryOpts = () => ({
	queryKey: [Q_DEPARTMENT_LIST],
	queryFn: () => getDepartmentOptions(),
});
