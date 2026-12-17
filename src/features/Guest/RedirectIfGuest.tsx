import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../services/Auth/useAuth.ts';

export default function RedirectIfGuest() {
	const { user, loading } = useAuth();

	if (loading) return <p>Loading...</p>;
	if (user) return <Navigate to="/guest" replace />;

	return <Outlet />;
}
