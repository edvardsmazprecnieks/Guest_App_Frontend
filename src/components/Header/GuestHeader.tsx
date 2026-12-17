import { Link, useLocation, useOutletContext } from 'react-router';
import { logout, type SessionUser } from '../../services/Auth/auth.api.ts';
import Button from '../Button/Button.tsx';
import styles from './Header.module.css';

function GuestHeader() {
	const { pathname } = useLocation();
	const showLogout = !pathname.startsWith('/guest/login');

	async function handleLogout() {
		await logout().catch(() => {});
		window.location.assign('/guest/login');
	}
	return (
		<header className={styles.header}>
			<h1 className={styles.title}>
				<Link className={styles.logo} to="/guest/">
					GuestAccess
				</Link>
			</h1>
			<nav aria-label="Main navigation" className={styles.nav}>
				{showLogout && (
					<Button
						className={styles.button}
						type="button"
						onClick={handleLogout}
					>
						Logout
					</Button>
				)}
			</nav>
		</header>
	);
}

export default GuestHeader;
