import type { designationSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createDesignation,
	deleteDesignation,
	updateDesignation,
} from './designation.service';

export const useCreateDesignationMutation = () =>
	useMutation({
		mutationFn: (payload: designationSchema.CreateDesignationRequest) =>
			createDesignation({ data: payload }),
	});

export const useUpdateDesignationMutation = () =>
	useMutation({
		mutationFn: (payload: designationSchema.UpdateDesignationRequest) =>
			updateDesignation({ data: payload }),
	});

export const useDeleteDesignationMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteDesignation({ data: { id: Number(id) } }),
	});
