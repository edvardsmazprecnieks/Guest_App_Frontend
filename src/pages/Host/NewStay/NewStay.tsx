import { type CSSProperties, useActionState, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../../components/Button/Button.tsx';
import {
	type Entity,
	getStates,
} from '../../../services/Entities/entities.api.ts';
import { createStay } from '../../../services/Stay/stay.api.ts';
import EntitiesOverlay from './EntitiesOverlay.tsx';
import styles from './NewStay.module.css';

type SaveState = {
	error: string;
	submitted: FormData;
} | null;

function NewStay() {
	const navigate = useNavigate();
	const [showWiFiKey, setShowWiFiKey] = useState(false);
	const [assignments, setAssignments] = useState<string[]>([]);
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);

	async function saveStay(
		_prevState: SaveState,
		formData: FormData,
	): Promise<SaveState> {
		const getData = (dataKey: string) =>
			String(formData.get(dataKey) ?? '');
		const dataError = (error: string) => ({ error, submitted: formData });

		const name = getData('name').trim();
		const email = getData('email').trim();

		const arrival = new Date(getData('timeFrom'));
		const departure = new Date(getData('timeTo'));

		if (!name) {
			return dataError('Please enter a name of your guest!');
		}
		if (!email) {
			return dataError('Please enter e-mail of your guest!');
		}

		if (
			Number.isNaN(arrival.getTime()) ||
			Number.isNaN(departure.getTime())
		) {
			return dataError(
				'Please enter departure and arrival time of your guest',
			);
		}
		if (departure <= arrival) {
			return dataError('Stay should end after it begins');
		}

		const arrivalTime = arrival.toISOString();
		const departureTime = departure.toISOString();

		try {
			const stayId = await createStay({
				name,
				email,
				arrivalTime,
				departureTime,
				entities: assignments.map((haEntity) => ({ haEntity })),
				instructions: getData('instructions').trim() || undefined,
				wifiName: getData('WiFiUser').trim() || undefined,
				wifiPassword: getData('WiFiPass').trim() || undefined,
			});
			navigate(`/host/stay/${stayId}`, { replace: true });
			return null;
		} catch (error) {
			return dataError(
				error instanceof Error
					? error.message
					: 'Failed to create stay.',
			);
		}
	}

	const [state, formAction, isPending] = useActionState(saveStay, null);

	const submittedValue = (name: string) =>
		String(state?.submitted.get(name) ?? '');

	const [entities, setEntities] = useState<Entity[] | null>(null);
	const [entitiesError, setEntitiesError] = useState<string | null>(null);

	useEffect(() => {
		let ignore = false;

		getStates()
			.then((data) => {
				if (!ignore) setEntities(data);
			})
			.catch((error: unknown) => {
				if (!ignore) {
					setEntitiesError(
						error instanceof Error
							? error.message
							: 'Failed to load entities',
					);
				}
			});

		return () => {
			ignore = true;
		};
	}, []);

	return (
		<div className={styles.page}>
			<form action={formAction} className={styles.form}>
				<div className={styles.gridForm}>
					<label htmlFor="name" className={styles.label}>
						Name / label
					</label>
					<input
						id="name"
						name="name"
						type="text"
						disabled={isPending || isOverlayOpen}
						required
						defaultValue={submittedValue('name')}
					/>
					<label htmlFor="timeFrom" className={styles.label}>
						Stay from
					</label>
					<input
						id="timeFrom"
						name="timeFrom"
						type="datetime-local"
						disabled={isPending || isOverlayOpen}
						required
						defaultValue={submittedValue('timeFrom')}
					/>
					<label htmlFor="timeTo" className={styles.label}>
						Stay until
					</label>
					<input
						id="timeTo"
						name="timeTo"
						type="datetime-local"
						disabled={isPending || isOverlayOpen}
						required
						defaultValue={submittedValue('timeTo')}
					/>
					<label htmlFor="email" className={styles.label}>
						E-mail
					</label>
					<input
						id="email"
						name="email"
						type="email"
						disabled={isPending || isOverlayOpen}
						required
						defaultValue={submittedValue('email')}
					/>
				</div>
				<Button
					type="button"
					disabled={isPending || isOverlayOpen}
					onClick={() => setIsOverlayOpen(true)}
					className={styles.button}
				>
					Select devices / entities
				</Button>
				<div className={styles.gridForm}>
					<label htmlFor="instructions">House instructions</label>
					<Button type="button" disabled={isPending || isOverlayOpen}>
						Use last used instructions
					</Button>
					<label htmlFor="WiFiUser" className={styles.label}>
						Wi-Fi username
					</label>
					<input
						id="WiFiUser"
						name="WiFiUser"
						type="text"
						disabled={isPending || isOverlayOpen}
						defaultValue={submittedValue('WiFiUser')}
					/>
					<label htmlFor="WiFiPass" className={styles.label}>
						Wi-Fi password
					</label>
					<div className={styles.inputWithButton}>
						<input
							id="WiFiPass"
							name="WiFiPass"
							type="text"
							autoComplete="off"
							spellCheck={false}
							autoCapitalize="off"
							style={
								{
									WebkitTextSecurity: showWiFiKey
										? 'none'
										: 'disc',
								} as CSSProperties
							}
							disabled={isPending || isOverlayOpen}
							defaultValue={submittedValue('WiFiPass')}
						/>
						<Button
							type="button"
							disabled={isPending || isOverlayOpen}
							onClick={() => setShowWiFiKey((prev) => !prev)}
						>
							{showWiFiKey ? 'Hide' : 'Show'}
						</Button>
					</div>
				</div>
				<textarea
					id="instructions"
					name="instructions"
					disabled={isPending || isOverlayOpen}
					className={styles.instructions}
					rows={5}
					placeholder={
						'Enter house instructions (like, how to sort trash etc.) here...'
					}
					defaultValue={submittedValue('instructions')}
				/>
				{state?.error && <p>{state.error}</p>}
				<Button
					type="submit"
					disabled={isOverlayOpen}
					className={styles.button}
				>
					{isPending ? 'Saving...' : 'Save'}
				</Button>
			</form>

			{isOverlayOpen && (
				<EntitiesOverlay
					entities={entities}
					error={entitiesError}
					initialSelected={assignments}
					onConfirm={(nextSelected) => {
						setAssignments(nextSelected);
						setIsOverlayOpen(false);
					}}
					onCancel={() => setIsOverlayOpen(false)}
				/>
			)}
		</div>
	);
}

export default NewStay;
