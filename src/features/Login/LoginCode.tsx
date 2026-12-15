import Button from '../../components/Button/Button.tsx';
import styles from './Login.module.css';

function LoginCode() {
	return (
		<div>
			<p className={styles.codeTitle}>
				Enter the code received in the e-mail
			</p>
			<form className={styles.form}>
				<div className={styles.formContainer}>
					<div className={styles.emailLine}>
						<label htmlFor="code">Code</label>
						<input
							type="text"
							inputMode="numeric"
							autoComplete="one-time-code"
							pattern="[0-9]{6}"
							id="code"
							name="code"
							maxLength={6}
							required
						/>
					</div>
					<Button type="submit" className={styles.button}>
						Verify
					</Button>
				</div>
			</form>
		</div>
	);
}

export default LoginCode;
