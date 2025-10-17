import { MONTHS } from "@/lib/constants";
import { getYear, setMonth, setYear } from "date-fns";
import * as React from "react";

export function useDatePicker() {
	const years = React.useMemo(() => {
		const today = new Date();
		const startYear = getYear(today) - 100;
		const endYear = getYear(today) + 100;
		const options = Array.from(
			{ length: endYear - startYear + 1 },
			(_, i) => startYear + i,
		);

		return {
			options,
			startYear,
			endYear,
		};
	}, []);

	function onChangeMonth(value: Date, month: string, cb: (date: Date) => void) {
		return cb(setMonth(value, MONTHS.indexOf(month)));
	}

	function onChangeYear(value: Date, year: string, cb: (date: Date) => void) {
		return cb(setYear(value, +year));
	}

	return { years, onChangeMonth, onChangeYear };
}
