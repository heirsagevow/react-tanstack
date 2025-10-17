import type { customerGroupSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
  createCustomerGroup,
  updateCustomerGroup,
  deleteCustomerGroupById,
} from './customer-group.service';

export const useCreateCustomerGroupMutation = () => 
  useMutation({
    mutationFn: (payload: customerGroupSchema.CreateCustomerGroupRequest) =>
      createCustomerGroup({ data: payload }),
  });

export const useUpdateCustomerGroupMutation = () => 
  useMutation({
    mutationFn: (payload: customerGroupSchema.UpdateCustomerGroupRequest) =>
      updateCustomerGroup({ data: payload }),
  });

export const useDeleteCustomerGroupMutation = () => 
  useMutation({
    mutationFn: (id: number | string) =>
      deleteCustomerGroupById({ data: { id: Number(id) } }),
  });
