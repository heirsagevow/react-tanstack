import type { holidaySchema } from '@/schemas';
import { Q_HOLIDAY_LIST } from './holiday.key';
import {
	getHolidayById,
	getHolidayList,
	getHolidayOptions,
} from './holiday.service';

export const holidayListQueryOpts = (
	params: holidaySchema.GetListHolidayRequest,
) => ({
	queryKey: [Q_HOLIDAY_LIST, params],
	queryFn: () => getHolidayList({ data: params }),
});

export const holidayDetailQueryOpts = (id: number | string) => ({
	enabled: !!id,
	queryKey: [Q_HOLIDAY_LIST, id],
	queryFn: () => getHolidayById({ data: { id: Number(id) } }),
});

export const holidayOptionsQueryOpts = () => ({
	queryKey: [Q_HOLIDAY_LIST],
	queryFn: () => getHolidayOptions(),
});
