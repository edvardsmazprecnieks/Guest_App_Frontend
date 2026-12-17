import { type SubmitEvent, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import Button from '../../components/Button/Button.tsx';
import { verifyLogin } from '../../services/Auth/auth.api.ts';
import styles from './Login.module.css';

type LoginCodeProps = {
	mode?: 'guest' | 'host';
};

function LoginCode({ mode = 'guest' }: LoginCodeProps) {
	const { state } = useLocation();
	const navigate = useNavigate();
	const [pending, setPending] = useState(false);
	const [error, setError] = useState('');
	const challenge =
		typeof state?.challenge === 'string' ? state.challenge : null;

	if (mode === 'guest' && !challenge) {
		return <Navigate to="/guest/login" replace />;
	}

	async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!challenge || pending) return;

		const code = String(
			new FormData(event.currentTarget).get('code') ?? '',
		).trim();

		setError('');
		setPending(true);

		try {
			const result = await verifyLogin(challenge, code);

			if (!result.ok) {
				setError(result.error);
				return;
			} else {
				if (mode === 'guest') {
					navigate('/guest', { replace: true });
				}
			}
		} catch {
			setError('Code verification failed');
		} finally {
			setPending(false);
		}
	}

	return (
		<div>
			<p className={styles.codeTitle}>
				Enter the code received in the e-mail
			</p>
			<form className={styles.form} onSubmit={handleSubmit}>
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
					<Button
						type="submit"
						className={styles.button}
						disabled={pending}
					>
						{pending ? 'Verifying...' : 'Verify'}
					</Button>
					{error && <p>{error}</p>}
				</div>
			</form>
		</div>
	);
}

export default LoginCode;
