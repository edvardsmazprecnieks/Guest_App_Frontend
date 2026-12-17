import { useEffect, useState } from 'react';
import { getCurrentUser, type SessionUser } from './auth.api.ts';

type AuthState = {
	user: SessionUser | null;
	loading: boolean;
	error: Error | null;
};

export function useAuth() {
	const [state, setState] = useState<AuthState>({
		user: null,
		loading: true,
		error: null,
	});

	useEffect(() => {
		let ignore = false;

		getCurrentUser()
			.then(
				(user) =>
					!ignore && setState({ user, loading: false, error: null }),
			)
			.catch(
				(error: Error) =>
					!ignore && setState({ user: null, loading: false, error }),
			);

		return () => {
			ignore = true;
		};
	}, []);

	return state;
}
