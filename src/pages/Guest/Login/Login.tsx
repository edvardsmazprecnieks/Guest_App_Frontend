import styles from './Login.module.css';
import Button from '../../../components/Button/Button.tsx';

function Login() {
	return (
		<div>
			<h2 className={styles.welcome}>Welcome, Guest!</h2>
			<form className={styles.form}>
				<div>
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

export default Login;
