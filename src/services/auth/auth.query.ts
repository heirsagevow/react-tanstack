import { queryOptions } from '@tanstack/react-query';
import { Q_GET_SESSION } from './auth.key';
import { getSession } from './auth.service';

export const getSessionQueryOpts = () =>
	queryOptions({
		queryKey: [Q_GET_SESSION],
		queryFn: () => getSession(),
		staleTime: 12 * 60,
	});
