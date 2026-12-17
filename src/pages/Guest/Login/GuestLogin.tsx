import { type SubmitEvent, useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/Button/Button.tsx';
import styles from '../../../features/Login/Login.module.css';
import { startLogin } from '../../../services/Auth/auth.api.ts';

function GuestLogin() {
	const navigate = useNavigate();
	const [pending, setPending] = useState(false);
	const [error, setError] = useState('');

	async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		if (pending) return;

		const email = String(
			new FormData(event.currentTarget).get('email') ?? '',
		).trim();

		setError('');
		setPending(true);

		try {
			const result = await startLogin(email);

			if (!result.ok) {
				setError(result.error);
				return;
			}

			navigate('/guest/login/verify', {
				state: { challenge: result.data.challenge },
			});
		} catch {
			setError('Code request failed.');
		} finally {
			setPending(false);
		}
	}

	return (
		<div>
			<h2 className={styles.welcome}>Welcome, Guest!</h2>
			<form className={styles.form} onSubmit={handleSubmit}>
				<div className={styles.formContainer}>
					<div className={styles.emailLine}>
						<label htmlFor="email">E-mail</label>
						<input type="email" id="email" name="email" />
					</div>
					<Button
						type="submit"
						className={styles.button}
						disabled={pending}
					>
						{pending ? 'Sending...' : 'Send code'}
					</Button>
					{error && <p>{error}</p>}
				</div>
			</form>
		</div>
	);
}

export default GuestLogin;
