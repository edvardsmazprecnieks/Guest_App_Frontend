import { Outlet } from 'react-router';
import GuestHeader from '../../components/Header/GuestHeader.tsx';

export default function GuestLayout() {
	return (
		<>
			<GuestHeader />
			<main>
				<Outlet />
			</main>
		</>
	);
}
