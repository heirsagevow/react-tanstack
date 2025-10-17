import { useMutation } from '@tanstack/react-query';

import type { sellingPriceGroupSchema } from '@/schemas';
import {
	createSellingPriceGroup,
	deleteSellingPriceGroupById,
	updateSellingPriceGroup,
} from './selling-price-group.service';

export const useCreateSellingPriceGroupMutation = () =>
	useMutation({
		mutationFn: (payload: sellingPriceGroupSchema.CreateSellingPriceGroupRequest) =>
			createSellingPriceGroup({ data: payload }),
	});

export const useUpdateSellingPriceGroupMutation = () =>
	useMutation({
		mutationFn: (payload: sellingPriceGroupSchema.UpdateSellingPriceGroupRequest) =>
			updateSellingPriceGroup({ data: payload }),
	});

export const useDeleteSellingPriceGroupMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteSellingPriceGroupById({ data: { id: Number(id) } }),
	});
