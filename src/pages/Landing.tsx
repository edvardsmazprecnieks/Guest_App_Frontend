import Button from '../components/Button/Button.tsx';
import styles from './Landing.module.css';

function Landing() {
	return (
		<div className={styles.landing}>
			<h2 className={styles.logo}>GuestAccess</h2>
			<div>
				<Button to="/host" className={styles.button}>
					Host
				</Button>
				<p>or</p>
				<Button to="/guest/login" className={styles.button}>
					Guest
				</Button>
			</div>
		</div>
	);
}

export default Landing;
