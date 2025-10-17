import { z } from 'zod';
import { paginationSchema } from '..';

export const Holiday = z.object({
	id: z.number().int().min(1, 'ID is required'),
	name: z.string().min(1, 'Name is required'),
	startDate: z.string(),
	endDate: z.string(),
	isOnAllBusinessLocations: z.boolean().default(false),
	businessLocationId: z.number().nullable(),
	note: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type Holiday = z.infer<typeof Holiday>;

export const HolidayListItem = Holiday.pick({
	id: true,
	name: true,
	startDate: true,
	endDate: true,
	isOnAllBusinessLocations: true,
	businessLocationId: true,
	note: true,
});

export type HolidayListItem = z.infer<typeof HolidayListItem>;

// ==============================================

export const CreateHolidayRequest = Holiday.pick({
	name: true,
	startDate: true,
	endDate: true,
	isOnAllBusinessLocations: true,
	businessLocationId: true,
	note: true,
});

export type CreateHolidayRequest = z.infer<typeof CreateHolidayRequest>;

export const CreateHolidayResponse = z.object({
	holidayId: z.number(),
});

export type CreateHolidayResponse = z.infer<typeof CreateHolidayResponse>;

export const GetListHolidayRequest = paginationSchema.PaginationRequest.extend({
	businessLocationId: z.number().nullable(),
	startDate: z.string().nullable(),
	endDate: z.string().nullable(),
});

export type GetListHolidayRequest = z.infer<typeof GetListHolidayRequest>;

export const GetListHolidayResponse =
	paginationSchema.PaginationResponse.extend({
		holidays: z.array(HolidayListItem),
		pagination: paginationSchema.PaginationResponse,
	});

export type GetListHolidayResponse = z.infer<typeof GetListHolidayResponse>;

export const UpdateHolidayRequest = Holiday.pick({
	id: true,
	name: true,
	startDate: true,
	endDate: true,
	businessLocationId: true,
	note: true,
});

export type UpdateHolidayRequest = z.infer<typeof UpdateHolidayRequest>;
