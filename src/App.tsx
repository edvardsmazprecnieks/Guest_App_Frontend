import { Route, Routes } from 'react-router';
import GuestLayout from './features/Guest/GuestLayout.tsx';
import RedirectIfGuest from './features/Guest/RedirectIfGuest.tsx';
import RequireRole from './features/Guest/RequireRole.tsx';
import HostLayout from './features/Host/HostLayout.tsx';
import LoginCode from './features/Login/LoginCode.tsx';
import Controls from './pages/Guest/Controls/Controls.tsx';
import GuestHome from './pages/Guest/Home/Home.tsx';
import Info from './pages/Guest/Info/Info.tsx';
import GuestLogin from './pages/Guest/Login/GuestLogin.tsx';
import AllGuests from './pages/Host/AllGuests/AllGuests.tsx';
import Audit from './pages/Host/Audit/Audit.tsx';
import EditStay from './pages/Host/EditStay/EditStay.tsx';
import HostHome from './pages/Host/Home/Home.tsx';
import HostLogin from './pages/Host/Login/HostLogin.tsx';
import NewStay from './pages/Host/NewStay/NewStay.tsx';
import Stay from './pages/Host/Stay/Stay.tsx';
import Landing from './pages/Landing.tsx';

function App() {
	return (
		<Routes>
			<Route path="/" element={<Landing />} />
			<Route path="/host" element={<HostLayout />}>
				<Route path="login" element={<HostLogin />} />
				<Route
					path="login/verify"
					element={<LoginCode mode="host" />}
				/>
				<Route element={<RequireRole userType="HOST" />}>
					<Route index element={<HostHome />} />
					<Route path="add-stay" element={<NewStay />} />
					<Route path="stay/:id" element={<Stay />} />
					<Route path="stay/:id/edit" element={<EditStay />} />
					<Route path="all-guests" element={<AllGuests />} />
					<Route path="audit" element={<Audit />} />
				</Route>
			</Route>
			<Route path="/guest" element={<GuestLayout />}>
				<Route element={<RedirectIfGuest />}>
					<Route path="login" element={<GuestLogin />} />
					<Route
						path="login/verify"
						element={<LoginCode mode="guest" />}
					/>
				</Route>
				<Route element={<RequireRole userType="GUEST" />}>
					<Route index element={<GuestHome />} />
					<Route path="home-info" element={<Info />} />
					<Route path="controls" element={<Controls />} />
				</Route>
			</Route>
		</Routes>
	);
}

export default App;
