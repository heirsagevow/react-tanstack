import { queryOptions } from '@tanstack/react-query';
import { Q_PROFILE } from './profile.key';
import { getProfile } from './profile.service';

export const profileQueryOpts = () =>
	queryOptions({
		queryKey: [Q_PROFILE],
		queryFn: () => getProfile(),
	});
