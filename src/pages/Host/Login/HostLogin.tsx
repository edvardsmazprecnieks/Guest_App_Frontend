import { type SubmitEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/Button/Button.tsx';
import styles from '../../../features/Login/Login.module.css';
import {
	hostSetupNeeded,
	startLogin,
} from '../../../services/Auth/auth.api.ts';
import HostSignup from './HostSignup.tsx';

function HostLogin() {
	const navigate = useNavigate();
	const [pending, setPending] = useState(false);
	const [error, setError] = useState('');

	async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		if (pending) return;

		const form = new FormData(event.currentTarget);
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		setError('');
		setPending(true);

		try {
			const result = await startLogin(email, password);

			if (!result.ok) {
				setError(result.error);
				return;
			}

			navigate('/host/login/verify', {
				state: { challenge: result.data.challenge },
			});
		} catch {
			setError('Code request failed.');
		} finally {
			setPending(false);
		}
	}
	const [needsSetup, setNeedsSetup] = useState<boolean | null>(null);

	useEffect(() => {
		hostSetupNeeded()
			.then(setNeedsSetup)
			.catch(() => setNeedsSetup(false));
	}, []);

	if (needsSetup === null) return <p>Loading...</p>;
	if (needsSetup) return <HostSignup onDone={() => setNeedsSetup(false)} />;

	return (
		<div>
			<h2 className={styles.welcome}>Welcome, Host!</h2>
			<form className={styles.form} onSubmit={handleSubmit}>
				<div className={styles.formContainer}>
					<div className={styles.emailLine}>
						<label htmlFor="email">E-mail</label>
						<input type="email" id="email" name="email" required />
					</div>
					<div className={styles.emailLine}>
						<label htmlFor="password">Password</label>
						<input
							type="password"
							id="password"
							name="password"
							autoComplete="current-password"
							required
						/>
					</div>
					<Button
						type="submit"
						className={styles.button}
						disabled={pending}
					>
						{pending ? 'Logging in...' : 'Login'}
					</Button>
					{error && <p>{error}</p>}
				</div>
			</form>
		</div>
	);
}

export default HostLogin;
