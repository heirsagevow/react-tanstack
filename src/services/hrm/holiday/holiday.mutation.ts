import type { holidaySchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import { createHoliday, deleteHoliday, updateHoliday } from './holiday.service';

export const useCreateHolidayMutation = () =>
	useMutation({
		mutationFn: (payload: holidaySchema.CreateHolidayRequest) =>
			createHoliday({ data: payload }),
	});

export const useUpdateHolidayMutation = () =>
	useMutation({
		mutationFn: (payload: holidaySchema.UpdateHolidayRequest) =>
			updateHoliday({ data: payload }),
	});

export const useDeleteHolidayMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteHoliday({ data: { id: Number(id) } }),
	});
