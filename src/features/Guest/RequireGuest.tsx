import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../services/Auth/useAuth.ts';

export default function RequireGuest() {
	const { user, loading, error } = useAuth();

	if (loading) return <p>Loading...</p>;
	if (error)
		return (
			<p>
				Something went wrong with your session. Please try again in a
				moment.
			</p>
		);
	if (!user) return <Navigate to="/guest/login" />;

	return <Outlet context={user} />;
}
