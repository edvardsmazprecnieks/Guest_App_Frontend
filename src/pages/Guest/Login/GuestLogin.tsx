import Button from '../../../components/Button/Button.tsx';
import styles from '../../../features/Login/Login.module.css';

function GuestLogin() {
	return (
		<div>
			<h2 className={styles.welcome}>Welcome, Guest!</h2>
			<form className={styles.form}>
				<div className={styles.formContainer}>
					<div className={styles.emailLine}>
						<label htmlFor="email">E-mail</label>
						<input type="email" id="email" name="email" />
					</div>
					<Button type="submit" className={styles.button}>
						Send code
					</Button>
				</div>
			</form>
		</div>
	);
}

export default GuestLogin;
