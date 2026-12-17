import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router';
import Button from '../../../components/Button/Button.tsx';
import type { SessionUser } from '../../../services/Auth/auth.api.ts';
import { getInstructionsByUserId } from '../../../services/Instructions/instructions.api.ts';
import styles from './Info.module.css';

type Instructions = {
	instructions: string | null;
	wifiName: string | null;
	wifiPassword: string | null;
};

function Info() {
	const user = useOutletContext<SessionUser>();
	const [error, setError] = useState<string | null>(null);
	const [instructions, setInstructions] = useState<Instructions | null>(null);

	useEffect(() => {
		setError(null);
		async function loadInstructions() {
			try {
				const instructions = await getInstructionsByUserId(user.id);
				setInstructions(instructions);
			} catch (error) {
				console.log(error);
				setError('Failed to load instructions.');
			}
		}

		void loadInstructions();

		return () => {};
	}, [user.id]);

	return (
		<div>
			<h2 className={styles.title}>House information</h2>

			{error && <p>{error}</p>}

			{(instructions?.wifiName || instructions?.wifiPassword) && (
				<div className={styles.wifiInfo}>
					<h3>WiFi</h3>
					{instructions?.wifiName && (
						<p>Name: {instructions.wifiName}</p>
					)}
					{instructions?.wifiPassword && (
						<p>Password: {instructions.wifiPassword}</p>
					)}
				</div>
			)}
			{!instructions?.instructions ? (
				<p>No instructions added for this stay.</p>
			) : (
				<p>{instructions.instructions}</p>
			)}
			<Button to="../" className={styles.button}>
				Go Back
			</Button>
		</div>
	);
}

export default Info;
