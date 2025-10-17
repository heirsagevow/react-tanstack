import { isValid, parse, parseISO } from 'date-fns';

const COMMON_FORMATS = [
	'yyyy-MM-dd',
	'dd/MM/yyyy',
	'MM/dd/yyyy',
	'dd-MM-yyyy',
	'MM-dd-yyyy',
	'yyyy/MM/dd',
	'yyyyMMdd',
];

export function parseDateString(value: string): Date | null {
	const isoDate = parseISO(value);
	if (isValid(isoDate)) {
		return isoDate;
	}

	for (const formatStr of COMMON_FORMATS) {
		const parsed = parse(value, formatStr, new Date());
		if (isValid(parsed)) {
			return parsed;
		}
	}

	return null;
}

export const formatDate = (dateString: string | undefined | null) => {
	if (!dateString) return '-';
	const [day, month, year] = dateString.split('-');
	const date = new Date(`${year}-${month}-${day}`);

	const getOrdinalSuffix = (day: number) => {
		if (day > 3 && day < 21) return 'th';
		switch (day % 10) {
			case 1:
				return 'st';
			case 2:
				return 'nd';
			case 3:
				return 'rd';
			default:
				return 'th';
		}
	};

	const formattedDay = `${date.getDate()}${getOrdinalSuffix(date.getDate())}`;
	return date
		.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		})
		.replace(/\d+/, formattedDay);
};

export function convertToISO(dateString: string): string | null {
	const date = parseDateString(dateString);
	return date ? date.toISOString() : null;
}
