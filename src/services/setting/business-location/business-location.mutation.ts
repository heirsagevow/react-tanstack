import type { businessLocationSchema } from "@/schemas";
import { useMutation } from "@tanstack/react-query";
import { 
    createBusinessLocation, 
    deleteBusinessLocationById, 
    updateBusinessLocation 
} from "./business-location.service";

export const useCreateBusinessLocation = () =>
	useMutation({
		mutationFn: (payload: businessLocationSchema.CreateBusinessLocationRequest) =>
			createBusinessLocation({ data: payload }),
	});

export const useUpdateBusinessLocationMutation = () =>
	useMutation({
		mutationFn: (payload: businessLocationSchema.UpdateBusinessLocationRequest) =>
			updateBusinessLocation({ data: payload }),
	});

export const useDeleteBusinessLocationMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteBusinessLocationById({ data: { id: Number(id) } }),
	});