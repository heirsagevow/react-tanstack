import type * as LabelPrimitive from '@radix-ui/react-label';
import * as React from 'react';

import { useFieldContext, useFormContext } from '@/hooks/use-form';
import { cn } from '@/lib/utils';
import { useStore } from '@tanstack/react-form';

import { useDatePicker } from '@/hooks/use-date-picker';
import { MONTHS } from '@/lib/constants';
import { Slot } from '@radix-ui/react-slot';
import { format, getMonth, getYear } from 'date-fns';
import {
	CalendarIcon,
	CheckIcon,
	ChevronsUpDownIcon,
	Eye,
	EyeOff,
} from 'lucide-react';
import type { Props } from 'react-select';
import { Button, type ButtonProps } from './button';
import { Calendar, type CalendarProps } from './calendar';
import { Checkbox, type CheckboxProps } from './checkbox';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from './command';
import { DurationPicker, type DurationPickerProps } from './duration-picker';
import { FileInput, type FileInputProps } from './file-input';
import { Input, type InputProps } from './input';
import { Label } from './label';
import { PhoneInput, type PhoneInputProps } from './phone-input';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import ReactSelect from './react-select';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
	type SelectValueProps,
} from './select';
import { Switch, type SwitchProps } from './switch';
import { Textarea, type TextareaProps } from './textarea';

const FormControl = React.forwardRef<
	React.ElementRef<typeof Slot>,
	React.ComponentPropsWithoutRef<typeof Slot>
>(({ id, ...props }, ref) => {
	const field = useFieldContext<string>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<Slot
			ref={ref}
			id={`${id}-form-id`}
			aria-describedby={
				errors.length === 0
					? `${id}-form-description`
					: `${id}-form-description ${id}-form-message`
			}
			aria-invalid={errors.length > 0 && field.state.meta.isTouched}
			{...props}
		/>
	);
});
FormControl.displayName = 'FormControl';

const FormLabel = React.forwardRef<
	React.ElementRef<typeof LabelPrimitive.Root>,
	React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
	// const field = useFieldContext<string>();
	// const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<Label
			ref={ref}
			className={cn(
				// errors.length > 0 && field.state.meta.isTouched && "text-destructive",
				className,
			)}
			htmlFor={`${props.id}-form-id`}
			{...props}
		/>
	);
});
FormLabel.displayName = 'FormLabel';

const FormDescription = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, id, ...props }, ref) => {
	return (
		<p
			ref={ref}
			id={`${id}-form-description`}
			className={cn('text-[0.8rem] text-muted-foreground/80', className)}
			{...props}
		/>
	);
});
FormDescription.displayName = 'FormDescription';

const FormMessage = React.forwardRef<
	HTMLParagraphElement,
	React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, id, ...props }, ref) => {
	const field = useFieldContext<string>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	if (!field.state.meta.isTouched) {
		return null;
	}

	return (
		<>
			{errors.map((error) => (
				<p
					key={typeof error === 'string' ? error : error.message}
					ref={ref}
					id={`${id}-form-message`}
					className={cn('text-[0.8rem] font-medium text-destructive', className)}
					{...props}
				>
					{typeof error === 'string' ? error : error.message}
				</p>
			))}
		</>
	);
});
FormMessage.displayName = 'FormMessage';

export function FormButton(props: ButtonProps) {
	const form = useFormContext();

	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<Button type="submit" disabled={isSubmitting} {...props} />
			)}
		</form.Subscribe>
	);
}

type FormFieldProps = {
	children: React.ReactNode;
	label?: string;
	description?: string;
	required?: boolean;
};

export const FormField = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement> & FormFieldProps
>(({ label, description, className, children, required, ...props }, ref) => {
	const id = React.useId();

	return (
		<div ref={ref} className={cn('space-y-2', className)} {...props}>
			{label && (
				<FormLabel id={id} className={cn(required && 'required-label')}>
					{label}
				</FormLabel>
			)}
			<FormControl id={id}>{children}</FormControl>
			{description && <FormDescription id={id}>{description}</FormDescription>}
			<FormMessage id={id} />
		</div>
	);
});

type FormInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
	label?: string;
	description?: string;
	required?: boolean;
	leading?: React.ReactNode;
	trailing?: React.ReactNode;
};

export function FormInput({
	label,
	description,
	required,
	leading,
	trailing,
	className,
	...props
}: FormInputProps) {
	const field = useFieldContext<string>();

	const isFile = props.type === 'file';

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (isFile) {
			const file = e.target.files?.[0];
			field.handleChange(file as any);
		} else {
			field.handleChange(e.target.value);
		}
	};

	return (
		<FormField label={label} description={description} required={required}>
			<div className={cn('relative flex items-center', className)}>
				{leading && (
					<div className="absolute left-3 pointer-events-none text-sm">
						{leading}
					</div>
				)}

				<Input
					value={isFile ? undefined : field.state.value}
					onBlur={field.handleBlur}
					onChange={handleChange}
					className={cn(leading ? 'pl-10' : '', trailing ? 'pr-10' : '')}
					disabled={props.readOnly}
					{...props}
				/>

				{trailing && <div className="absolute right-3 text-sm">{trailing}</div>}
			</div>
		</FormField>
	);
}

type FormInputNumberProps = InputProps & Omit<FormFieldProps, 'children'>;

export function FormInputNumber({
	label,
	description,
	required,
	...props
}: FormInputNumberProps) {
	const field = useFieldContext<number | null>();

	return (
		<FormField label={label} description={description} required={required}>
			<Input
				type="number"
				value={field.state.value ?? ''}
				onBlur={field.handleBlur}
				onChange={(e) => {
					const value = e.target.value;
					field.handleChange(value === '' ? null : Number(value));
				}}
				{...props}
			/>
		</FormField>
	);
}

type FormSelectProps = SelectValueProps &
	Omit<FormFieldProps, 'children'> & {
		options: { label: string; value: string | number }[];
		readOnly?: boolean;
		required?: boolean;
		onValueChange?: (value: string) => void;
		defaultValue?: string;
	};

export function FormSelect({
	label,
	description,
	options,
	className,
	readOnly,
	required,
	onValueChange,
	...props
}: FormSelectProps) {
	const field = useFieldContext<string>();

	return (
		<Select
			onValueChange={onValueChange ? onValueChange : field.handleChange}
			defaultValue={`${field.state.value}`}
			value={`${field.state.value}`}
		>
			<FormField
				className={cn(readOnly && 'pointer-events-none')}
				label={label}
				description={description}
				required={required}
			>
				<SelectTrigger
					className={cn('w-full', readOnly && 'pointer-events-none', className)}
				>
					<SelectValue onBlur={field.handleBlur} {...props} />
				</SelectTrigger>
			</FormField>

			<SelectContent>
				{options.map((option) => (
					<SelectItem key={`${option.value}`} value={`${option.value}`}>
						{option.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}

type FormCalendarProps = Omit<CalendarProps, 'mode'> &
	Omit<FormFieldProps, 'children'> & {
		required?: boolean;
		readOnly?: boolean;
	};

export function FormCalendar({
	label,
	description,
	readOnly,
	required,
	...props
}: FormCalendarProps) {
	const field = useFieldContext<Date | undefined>();
	const { years, onChangeMonth, onChangeYear } = useDatePicker();

	function handleChangeMonth(month: string) {
		onChangeMonth(field.state.value!, month, (e) => field.handleChange(e));
	}

	function handleChangeYear(year: string) {
		onChangeYear(field.state.value!, year, (e) => field.handleChange(e));
	}

	return (
		<Popover open={readOnly ? !readOnly : undefined}>
			<PopoverTrigger asChild>
				<FormField label={label} description={description} required={required}>
					<Button
						variant={'outline'}
						className={cn(
							'w-full pl-3 text-left font-normal',
							!field.state.value && 'text-muted-foreground',
						)}
						onBlur={field.handleBlur}
					>
						{field.state.value ? (
							format(field.state.value, 'PPP')
						) : (
							<span>Pick a date</span>
						)}
						<CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
					</Button>
				</FormField>
			</PopoverTrigger>
			<PopoverContent className="w-auto p-0" align="start">
				<div className="p-4 pb-0 flex items-center gap-2">
					<Select
						value={MONTHS[getMonth(field.state.value!)]}
						onValueChange={handleChangeMonth}
					>
						<SelectTrigger className={cn('w-full')}>
							<SelectValue placeholder="month" onBlur={field.handleBlur} />
						</SelectTrigger>

						<SelectContent>
							{MONTHS.map((option) => (
								<SelectItem key={option} value={option}>
									{option}
								</SelectItem>
							))}
						</SelectContent>
					</Select>

					<Select
						value={getYear(field.state.value!).toString()}
						onValueChange={handleChangeYear}
					>
						<SelectTrigger className={cn('w-full')}>
							<SelectValue placeholder="year" onBlur={field.handleBlur} />
						</SelectTrigger>

						<SelectContent>
							{years.options.map((option) => (
								<SelectItem key={option} value={option.toString()}>
									{option}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
				<Calendar
					mode="single"
					selected={field.state.value}
					// @ts-ignore
					onSelect={(e) => {
						field.handleChange(e);
					}}
					disabled={(date) => date > new Date() || date < new Date('1900-01-01')}
					initialFocus
					month={field.state.value}
					onMonthChange={field.handleChange}
					{...props}
				/>
			</PopoverContent>
		</Popover>
	);
}

type FormTextareaProps = TextareaProps & Omit<FormFieldProps, 'children'>;

export function FormTextarea({
	label,
	description,
	required,
	...props
}: FormTextareaProps) {
	const field = useFieldContext<string>();

	return (
		<FormField label={label} description={description} required={required}>
			<Textarea
				value={field.state.value}
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e.target.value)}
				{...props}
			/>
		</FormField>
	);
}

type FormComboboxProps = {
	placeholder?: string;
	label?: string;
	description?: string;
	options: { label: string; value: string }[];
	required?: boolean;
};

export function FormAutocomplete({
	placeholder = 'select items',
	label,
	description,
	required,
	options,
}: FormComboboxProps) {
	const field = useFieldContext<string | undefined>();

	const current = React.useMemo(() => {
		if (!field.state.value) return placeholder;
		return options.find((option) => option.value === field.state.value)?.label;
	}, [field.state.value, placeholder, options]);

	function handleSelect(value: string) {
		field.handleChange(value);
	}

	return (
		<Popover>
			<PopoverTrigger asChild>
				<FormField label={label} description={description} required={required}>
					<Button
						variant="outline"
						// biome-ignore lint/a11y/useSemanticElements: <explanation>
						role="combobox"
						className={cn(
							'w-[200px] justify-between',
							!field.state.value && 'text-muted-foreground',
						)}
					>
						{current}
						<ChevronsUpDownIcon className="opacity-50" />
					</Button>
				</FormField>
			</PopoverTrigger>
			<PopoverContent className="w-[200px] p-0">
				<Command>
					<CommandInput placeholder="Search framework..." className="h-9" />
					<CommandList>
						<CommandEmpty>No framework found.</CommandEmpty>
						<CommandGroup>
							{options.map((option) => (
								<CommandItem
									value={option.label}
									key={option.value}
									onSelect={() => {
										handleSelect(option.value);
									}}
								>
									{option.label}
									<CheckIcon
										className={cn(
											'ml-auto',
											option.value === field.state.value ? 'opacity-100' : 'opacity-0',
										)}
									/>
								</CommandItem>
							))}
						</CommandGroup>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}

type FormReactSelectProps = Props<any> &
	Omit<FormFieldProps, 'children'> & {
		options: { label: string; value?: string | number }[];
		readOnly?: boolean;
		required?: boolean;
		onValueChange?: (value: string | number | null) => void;
		defaultValue?: { label: string; value: string | number } | null;
	};
export function FormReactSelect({
	label,
	description,
	options,
	className,
	readOnly,
	required,
	onValueChange,
	...props
}: FormReactSelectProps) {
	const field = useFieldContext<string | null>();

	const currentValue = React.useMemo(
		() =>
			field.state.value !== null
				? options.find((option) => `${option.value}` === `${field.state.value}`)
				: null,
		[options, field.state.value],
	);

	return (
		<FormField
			className={cn(readOnly && 'pointer-events-none', className)}
			label={label}
			description={description}
			required={required}
		>
			<ReactSelect
				className={cn(readOnly && 'pointer-events-none')}
				value={currentValue}
				options={options}
				onChange={(e: any) => {
					if (!e) {
						if (onValueChange) {
							return onValueChange(null);
						}
						return field.handleChange(null);
					}

					if (onValueChange) {
						return onValueChange(e.value);
					}

					field.handleChange(e.value);
				}}
				isSearchable={false}
				isClearable={!required}
				controlShouldRenderValue={field.state.value !== null}
				{...props}
			/>
		</FormField>
	);
}

type FormReactMultiSelectProps = Props<any> &
	Omit<FormFieldProps, 'children'> & {
		options: { label: string; value?: string | number }[];
		readOnly?: boolean;
		required?: boolean;
		onValueChange?: (value: (string | number)[] | null) => void;
		defaultValue?: { label: string; value: string | number }[] | null;
	};

export function FormReactMultiSelect({
	label,
	description,
	options,
	className,
	readOnly,
	required,
	onValueChange,
	...props
}: FormReactMultiSelectProps) {
	const field = useFieldContext<(string | number)[] | null>();

	const selectedValues = React.useMemo(() => {
		if (field.state.value === null || !Array.isArray(field.state.value)) {
			return [];
		}
		return field.state.value;
	}, [field.state.value]);

	const selectedOptions = React.useMemo(() => {
		return selectedValues
			.map((value) => {
				const option = options.find((opt) => String(opt.value) === String(value));
				return option ? { label: option.label, value: option.value } : null;
			})
			.filter(Boolean);
	}, [selectedValues, options]);

	const handleChange = React.useCallback(
		(newSelectedOptions: any) => {
			if (!newSelectedOptions) {
				field.handleChange(null);
				onValueChange?.(null);
				return;
			}

			const selectedArray = Array.isArray(newSelectedOptions)
				? newSelectedOptions
				: [newSelectedOptions];

			const newValues = selectedArray.map((option) => option.value);

			field.handleChange(newValues);
			onValueChange?.(newValues);
		},
		[field, onValueChange],
	);

	return (
		<FormField
			className={cn(readOnly && 'pointer-events-none', className)}
			label={label}
			description={description}
			required={required}
		>
			<ReactSelect
				className={cn(readOnly && 'pointer-events-none')}
				value={selectedOptions}
				options={options}
				isMulti
				onChange={handleChange}
				isSearchable={false}
				isClearable={!required}
				closeMenuOnSelect={false}
				{...props}
			/>
		</FormField>
	);
}

type FormSwitchProps = SwitchProps & Omit<FormFieldProps, 'children'>;

export function FormSwitch({
	label,
	description,
	className,
	required,
	variant,
	...props
}: FormSwitchProps) {
	const field = useFieldContext<boolean>();

	return (
		<FormField label={label} required={required}>
			<div className="flex gap-4 items-center pt-">
				<Switch
					checked={field.state.value}
					onCheckedChange={field.handleChange}
					variant={variant}
					{...props}
				/>
				<p className="text-sm text-muted-foreground">{description}</p>
			</div>
		</FormField>
	);
}

type FormCheckboxProps = Omit<CheckboxProps, 'onCheckedChange'> &
	Omit<FormFieldProps, 'children'> & {
		onCheckedChange?: (checked: boolean) => void;
	};

export function FormCheckbox({
	label,
	description,
	className,
	required,
	...props
}: FormCheckboxProps) {
	const field = useFieldContext<boolean>();

	return (
		<FormField label={label} description={description} required={required}>
			<Checkbox
				checked={field.state.value}
				onCheckedChange={field.handleChange}
				{...props}
			/>
		</FormField>
	);
}

type FormPhoneInputProps = PhoneInputProps & Omit<FormFieldProps, 'children'>;

export function FormPhoneInput({
	label,
	description,
	required,
	...props
}: FormPhoneInputProps) {
	const field = useFieldContext<string>();

	return (
		<FormField label={label} description={description} required={required}>
			<PhoneInput
				value={field.state.value}
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e)}
				{...props}
			/>
		</FormField>
	);
}

type FormPasswordProps = Omit<React.ComponentProps<typeof Input>, 'type'> & {
	label?: string;
	description?: string;
	required?: boolean;
};

export function FormPassword({
	label,
	description,
	required,
	...props
}: FormPasswordProps) {
	const [show, setShow] = React.useState(false);
	const field = useFieldContext<string>();

	return (
		<FormField label={label} description={description} required={required}>
			<div className="relative">
				<Input
					type={show ? 'text' : 'password'}
					value={field.state.value}
					onBlur={field.handleBlur}
					onChange={(e) => field.handleChange(e.target.value)}
					className="pr-10"
					{...props}
				/>
				<button
					type="button"
					onClick={() => setShow((prev) => !prev)}
					className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
					tabIndex={-1}
				>
					{show ? <EyeOff size={16} /> : <Eye size={16} />}
				</button>
			</div>
		</FormField>
	);
}

type FormDurationProps = DurationPickerProps & Omit<FormFieldProps, 'children'>;

export function FormDuration({
	label,
	description,
	required,
	readOnly,
	placeholder,
	...props
}: FormDurationProps) {
	const field = useFieldContext<string>();
	const [localValue, setLocalValue] = React.useState<number | null>(null);
	const [localUnit, setLocalUnit] = React.useState<'days' | 'months' | 'years'>(
		'days',
	);

	// Parse ISO8601 duration string into value and unit
	React.useEffect(() => {
		if (field.state.value) {
			const match = field.state.value.match(/P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)D)?/);
			if (match) {
				const years = Number.parseInt(match[1] || '0');
				const months = Number.parseInt(match[2] || '0');
				const days = Number.parseInt(match[3] || '0');

				if (years > 0) {
					setLocalValue(years);
					setLocalUnit('years');
				} else if (months > 0) {
					setLocalValue(months);
					setLocalUnit('months');
				} else {
					setLocalValue(days);
					setLocalUnit('days');
				}
			}
		} else {
			setLocalValue(null);
			setLocalUnit('days');
		}
	}, [field.state.value]);

	// Convert value and unit to ISO8601 duration string
	const updateFormValue = React.useCallback(
		(value: number | null, unit: 'days' | 'months' | 'years') => {
			if (value === null) {
				field.handleChange('');
				return;
			}

			let duration = 'P';
			switch (unit) {
				case 'years':
					duration += `${value}Y`;
					break;
				case 'months':
					duration += `${value}M`;
					break;
				case 'days':
					duration += `${value}D`;
					break;
			}
			if (duration === 'P') duration = 'P0D';
			field.handleChange(duration);
		},
		[field],
	);

	const handleValueChange = React.useCallback(
		(newValue: number | null) => {
			setLocalValue(newValue);
			updateFormValue(newValue, localUnit);
		},
		[localUnit, updateFormValue],
	);

	const handleUnitChange = React.useCallback(
		(newUnit: 'days' | 'months' | 'years') => {
			setLocalUnit(newUnit);
			// Only update form value after unit selection is complete
			requestAnimationFrame(() => {
				updateFormValue(localValue, newUnit);
			});
		},
		[localValue, updateFormValue],
	);

	return (
		<FormField label={label} description={description} required={required}>
			<DurationPicker
				value={localValue}
				unit={localUnit}
				onValueChange={handleValueChange}
				onUnitChange={handleUnitChange}
				disabled={props.disabled}
				readOnly={readOnly}
				placeholder={placeholder}
				{...props}
			/>
		</FormField>
	);
}

type FormFileInputProps = Omit<FileInputProps, 'onChange' | 'value'> &
	Omit<FormFieldProps, 'children'>;

export function FormFileInput({
	label,
	description,
	required,
	...props
}: FormFileInputProps) {
	const field = useFieldContext<File | null>();
	const [preview, setPreview] = React.useState<string | null>(null);

	return (
		<FormField label={label} description={description} required={required}>
			<FileInput
				value={field.state.value}
				preview={preview}
				onPreviewChange={setPreview}
				onBlur={field.handleBlur}
				onChange={field.handleChange}
				required={required}
				{...props}
			/>
		</FormField>
	);
}
