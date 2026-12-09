import { Link } from 'react-router';
import Button from '../Button/Button.tsx';
import styles from './Header.module.css';

function GuestHeader() {
	return (
		<header className={styles.header}>
			<h1 className={styles.title}>
				<Link className={styles.logo} to="/guest/">
					GuestAccess
				</Link>
			</h1>
			<nav aria-label="Main navigation" className={styles.nav}>
				<Button className={styles.button} type="button">
					Logout
				</Button>
			</nav>
		</header>
	);
}

export default GuestHeader;
