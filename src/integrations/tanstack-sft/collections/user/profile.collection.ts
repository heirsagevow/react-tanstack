import { profileSchema } from '@/schemas';
import {
	getProfile,
	updateProfile,
} from '@/services/user/profile/profile.service';

const ProfileCollection = {
	name: 'Profile',
	parent: 'User',
	items: [
		{
			name: 'Get Profile',
			description: 'Get the profile of the authenticated user',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getProfile,
		},
		{
			name: 'Update Profile',
			description: 'Update the profile of the authenticated user',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'form-data' as const,
			dataSchema: profileSchema.UpdateProfileRequest,
			serverFunction: updateProfile,
		},
	],
};

export default ProfileCollection;
