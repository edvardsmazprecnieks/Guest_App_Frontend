import { Link } from 'react-router';
import Button from '../Button/Button.tsx';
import styles from './Header.module.css';

function HostHeader() {
	return (
		<header className={styles.header}>
			<h1 className={styles.title}>
				<Link className={styles.logo} to="/host/">
					GuestAccess
				</Link>
			</h1>
			<nav aria-label="Main navigation" className={styles.nav}>
				<Button className={styles.button} to="/host/all-guests">
					All guests
				</Button>
				<Button className={styles.button} to="/host/audit">
					Audit
				</Button>
				<Button className={styles.button} type="button">
					Logout
				</Button>
			</nav>
		</header>
	);
}

export default HostHeader;
