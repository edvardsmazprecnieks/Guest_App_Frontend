import { type SubmitEvent, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import styles from '../../../features/Login/Login.module.css';
import { hostSetup } from '../../../services/Auth/auth.api.ts';

type HostSignupProps = { onDone: () => void };

function HostSignup({ onDone }: HostSignupProps) {
	const [pending, setPending] = useState<boolean>(false);
	const [error, setError] = useState('');

	async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		if (pending) return;

		const form = new FormData(event.currentTarget);
		const name = String(form.get('name') ?? '').trim();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		setError('');
		setPending(true);

		try {
			const result = await hostSetup(name, email, password);
			if (!result.ok) {
				setError(result.error);
				return;
			}
			onDone();
		} catch {
			setError('Sign-up failed.');
		} finally {
			setPending(false);
		}
	}

	return (
		<div>
			<h2 className={styles.welcome}>Create the host account</h2>
			<form className={styles.form} onSubmit={handleSubmit}>
				<div className={styles.formContainer}>
					<div className={styles.emailLine}>
						<label htmlFor="name">Name</label>
						<input type="text" id="name" name="name" required />
					</div>
					<div className={styles.emailLine}>
						<label htmlFor="email">E-mail</label>
						<input type="email" id="email" name="email" required />
					</div>
					<div className={styles.emailLine}>
						<label htmlFor="password">
							Password (min. 12 characters)
						</label>
						<input
							type="password"
							id="password"
							name="password"
							autoComplete="new-password"
							minLength={12}
							required
						/>
					</div>
					<Button
						type="submit"
						className={styles.button}
						disabled={pending}
					>
						{pending ? 'Creating...' : 'Create host'}
					</Button>
					{error && <p>{error}</p>}
				</div>
			</form>
		</div>
	);
}

export default HostSignup;
