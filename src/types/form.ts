import type { ReactNode } from 'react';

export type FormProps<T> = {
	data?: T;
	errors?: ValidationError[];
	mode?: 'detail' | 'update';
	back?: ReactNode;
	onBack?: () => void;
	onSubmit?: (payload: T) => void | Promise<void>;
	submitButtonTitle?: string;
};

export type ValidationError = {
	path: string;
	message: string;
};
