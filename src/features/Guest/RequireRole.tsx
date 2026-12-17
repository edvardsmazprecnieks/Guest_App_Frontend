import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../services/Auth/useAuth.ts';

type RequireRoleProps = { userType: 'GUEST' | 'HOST' };

export default function RequireRole({ userType }: RequireRoleProps) {
	const { user, loading, error } = useAuth();
	const loginPath = userType === 'HOST' ? '/host/login' : '/guest/login';

	if (loading) return <p>Loading...</p>;
	if (error)
		return (
			<p>
				Something went wrong with your session. Please try again in a
				moment.
			</p>
		);
	if (!user || user.type !== userType)
		return <Navigate to={loginPath} replace />;

	return <Outlet context={user} />;
}
