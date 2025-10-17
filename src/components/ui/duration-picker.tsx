import { cn } from '@/lib/utils';
import type * as React from 'react';
import { Input } from './input';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from './select';

export interface DurationPickerProps
	extends React.HTMLAttributes<HTMLDivElement> {
	value?: number | null;
	unit?: 'days' | 'months' | 'years';
	onValueChange?: (value: number | null) => void;
	onUnitChange?: (unit: 'days' | 'months' | 'years') => void;
	disabled?: boolean;
	readOnly?: boolean;
	placeholder?: string;
}

export function DurationPicker({
	value = null,
	unit = 'days',
	onValueChange,
	onUnitChange,
	disabled,
	readOnly,
	placeholder = 'Enter duration',
	className,
	...props
}: DurationPickerProps) {
	const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue =
			e.target.value === '' ? null : Number.parseInt(e.target.value);
		if (newValue === null || newValue >= 0) {
			onValueChange?.(newValue);
		}
	};

	return (
		<div className={cn('flex', className)} {...props}>
			<div className="relative flex-1">
				<Input
					type="number"
					min={0}
					value={value ?? ''}
					onChange={handleValueChange}
					disabled={disabled || readOnly}
					readOnly={readOnly}
					placeholder={placeholder}
					className="pr-24"
				/>
				<div className="absolute right-0 top-0 h-full">
					<Select
						value={unit}
						onValueChange={(value) =>
							onUnitChange?.(value as 'days' | 'months' | 'years')
						}
						disabled={disabled || readOnly}
					>
						<SelectTrigger className="h-full rounded-l-none border-l-0">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="days">Days</SelectItem>
							<SelectItem value="months">Months</SelectItem>
							<SelectItem value="years">Years</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>
		</div>
	);
}
