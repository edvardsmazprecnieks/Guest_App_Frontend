import { Link, useLocation } from 'react-router';
import { logout } from '../../services/Auth/auth.api.ts';
import Button from '../Button/Button.tsx';
import styles from './Header.module.css';

function HostHeader() {
	const { pathname } = useLocation();
	const showLogout = !pathname.startsWith('/host/login');

	async function handleLogout() {
		await logout().catch(() => {});
		window.location.assign('/host/login');
	}

	return (
		<header className={styles.header}>
			<h1 className={styles.title}>
				<Link className={styles.logo} to="/host/">
					GuestAccess
				</Link>
			</h1>
			<nav aria-label="Main navigation" className={styles.nav}>
				{showLogout && (
					<>
						<Button className={styles.button} to="/host/all-guests">
							All guests
						</Button>
						<Button className={styles.button} to="/host/audit">
							Audit
						</Button>
						<Button
							className={styles.button}
							type="button"
							onClick={handleLogout}
						>
							Logout
						</Button>
					</>
				)}
			</nav>
		</header>
	);
}

export default HostHeader;
