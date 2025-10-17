import { queryOptions } from '@tanstack/react-query';
import {
  Q_CUSTOMER_GROUP_DETAIL,
  Q_CUSTOMER_GROUP_LIST,
  Q_CUSTOMER_GROUP_OPTIONS,
} from './customer-group.key';
import {
  getCustomerGroupById,
  getCustomerGroupList,
  getCustomerGroupOptions,
} from './customer-group.service';
import type { customerGroupSchema } from '@/schemas';

export const customerGroupListQueryOpts = (
  params: customerGroupSchema.GetListCustomerGroupRequest,
) => 
  queryOptions({
    queryKey: [Q_CUSTOMER_GROUP_LIST, params],
    queryFn: () => getCustomerGroupList({ data: params }),
});

export const customerGroupDetailQueryOpts = (id: number | string) => 
  queryOptions({
    enabled: !!id,
    queryKey: [Q_CUSTOMER_GROUP_DETAIL, id],
    queryFn: () => getCustomerGroupById({ data: { id: Number(id) } }),
});

export const customerGroupOptionsQueryOpts = () => 
  queryOptions({
    queryKey: [Q_CUSTOMER_GROUP_OPTIONS],
    queryFn: () => getCustomerGroupOptions(),
});
