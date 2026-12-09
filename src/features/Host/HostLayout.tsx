import { Outlet } from 'react-router';
import HostHeader from '../../components/Header/HostHeader.tsx';

export default function HostLayout() {
	return (
		<>
			<HostHeader />
			<main>
				<Outlet />
			</main>
		</>
	);
}
