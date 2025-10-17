import { objectToFormData } from '@/lib/form-data';
import { profileSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import { updateProfile } from './profile.service';

export const useUpdateProfileMutation = () =>
	useMutation({
		mutationFn: (payload: profileSchema.UpdateProfileRequest) => {
			const formData = objectToFormData(
				payload,
				profileSchema.UpdateProfileRequest,
			);
			return updateProfile({ data: formData });
		},
	});
