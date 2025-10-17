import {
	FormAutocomplete,
	FormButton,
	FormCalendar,
	FormCheckbox,
	FormDuration,
	FormFileInput,
	FormInput,
	FormInputNumber,
	FormPassword,
	FormPhoneInput,
	FormReactMultiSelect,
	FormReactSelect,
	FormSelect,
	FormSwitch,
	FormTextarea,
} from '@/components/ui/form';
import { createFormHookContexts } from '@tanstack/react-form';
import { createFormHook } from '@tanstack/react-form';

export const { fieldContext, useFieldContext, formContext, useFormContext } =
	createFormHookContexts();

export const { useAppForm } = createFormHook({
	fieldComponents: {
		Input: FormInput,
		InputNumber: FormInputNumber,
		Switch: FormSwitch,
		Checkbox: FormCheckbox,
		TextArea: FormTextarea,
		Select: FormSelect,
		ReactSelect: FormReactSelect,
		ReactMultiSelect: FormReactMultiSelect,
		Calendar: FormCalendar,
		Autocomplete: FormAutocomplete,
		Password: FormPassword,
		PhoneInput: FormPhoneInput,
		Duration: FormDuration,
		FileInput: FormFileInput,
	},
	formComponents: {
		SubmitButton: FormButton,
	},
	fieldContext,
	formContext,
});
