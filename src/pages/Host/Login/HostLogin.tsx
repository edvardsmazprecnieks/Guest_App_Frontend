import Button from '../../../components/Button/Button.tsx';
import styles from '../../../features/Login/Login.module.css';

function HostLogin() {
	return (
		<div>
			<h2 className={styles.welcome}>Welcome, Host!</h2>
			<form className={styles.form}>
				<div className={styles.formContainer}>
					<div className={styles.emailLine}>
						<label htmlFor="email">E-mail</label>
						<input type="email" id="email" name="email" />
					</div>
					<div className={styles.emailLine}>
						<label htmlFor="password">Password</label>
						<input type="password" id="password" name="password" />
					</div>
					<Button type="submit" className={styles.button}>
						Login
					</Button>
				</div>
			</form>
		</div>
	);
}

export default HostLogin;
