import { DateTime } from 'luxon';
import { type CSSProperties, useActionState, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import Button from '../../../components/Button/Button.tsx';
import {
	type Entity,
	getStates,
} from '../../../services/Entities/entities.api.ts';
import { editStay, getStay } from '../../../services/Stay/stay.api.ts';
import EntitiesOverlay from '../NewStay/EntitiesOverlay.tsx';
import styles from '../NewStay/NewStay.module.css';

const STAY_ZONE = 'Europe/Berlin';
const INPUT_FORMAT = "yyyy-MM-dd'T'HH:mm";

function toDateTimeLocal(value?: string | null): string {
	if (!value) return '';

	const date = DateTime.fromISO(value, { zone: STAY_ZONE });
	return date.isValid ? date.toFormat(INPUT_FORMAT) : '';
}

type SaveState = {
	error: string;
	submitted: FormData;
} | null;

type StayEntity = {
	id: number;
	friendlyName: string;
	entityId: string;
	type: string;
};

type StayInstructions = {
	instructions: string | null;
	wifiName: string | null;
	wifiPassword: string | null;
};

type StayInfo = {
	userName: string;
	stayFrom: string;
	stayTo: string;
	userEmail: string;
	entities: StayEntity[];
	instructions: StayInstructions;
};

function EditStay() {
	const navigate = useNavigate();
	const [showWiFiKey, setShowWiFiKey] = useState(false);
	const [assignments, setAssignments] = useState<string[]>([]);
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);
	const { id } = useParams<'id'>();
	const [stayInfo, setStayInfo] = useState<StayInfo | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [entitiesError, setEntitiesError] = useState<string | null>(null);
	const [entities, setEntities] = useState<Entity[] | null>(null);

	useEffect(() => {
		if (!id) return;

		let ignore = false;
		setStayInfo(null);
		setError(null);

		async function loadStayInfo(stayId: number) {
			try {
				const stay: StayInfo = await getStay(stayId);
				if (!ignore) {
					setStayInfo(stay);
					setAssignments(
						stay.entities.map(({ entityId }) => entityId),
					);
				}
			} catch {
				if (!ignore) {
					setError('Could not load the stay');
				}
			}
		}

		void loadStayInfo(Number(id));

		return () => {
			ignore = true;
		};
	}, [id]);

	useEffect(() => {
		if (!isOverlayOpen) return;
		let ignore = false;

		async function loadEntities() {
			try {
				const availableEntities = await getStates();
				if (!ignore) setEntities(availableEntities);
			} catch {
				if (!ignore)
					setEntitiesError('Could not load available entities');
			}
		}

		void loadEntities();

		return () => {
			ignore = true;
		};
	}, [isOverlayOpen]);

	function openOverlay() {
		setEntities(null);
		setError(null);
		setIsOverlayOpen(true);
	}

	async function saveStay(
		_prevState: SaveState,
		formData: FormData,
	): Promise<SaveState> {
		const getData = (dataKey: string) =>
			String(formData.get(dataKey) ?? '');
		const dataError = (error: string) => ({ error, submitted: formData });

		const arrival = new Date(getData('timeFrom'));
		const departure = new Date(getData('timeTo'));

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
			await editStay(
				{
					arrivalTime,
					departureTime,
					entities: assignments.map((haEntity) => ({ haEntity })),
					instructions: getData('instructions').trim() || undefined,
					wifiName: getData('WiFiUser').trim() || undefined,
					wifiPassword: getData('WiFiPass').trim() || undefined,
				},
				Number(id),
			);
			navigate(`/host/stay/${id}`, { replace: true });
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

	if (!id) return <p>Stay ID is missing.</p>;
	if (error) return <p>{error}</p>;
	if (!stayInfo) return <p>Loading stay, please wait...</p>;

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
						disabled
						required
						defaultValue={stayInfo?.userName}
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
						defaultValue={toDateTimeLocal(stayInfo?.stayFrom)}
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
						defaultValue={toDateTimeLocal(stayInfo?.stayTo)}
					/>
					<label htmlFor="email" className={styles.label}>
						E-mail
					</label>
					<input
						id="email"
						name="email"
						type="email"
						disabled
						required
						defaultValue={stayInfo?.userEmail}
					/>
				</div>
				<Button
					type="button"
					disabled={isPending || isOverlayOpen}
					onClick={openOverlay}
					className={styles.button}
				>
					Select devices / entities
				</Button>
				<div className={styles.gridForm}>
					<label htmlFor="instructions">House instructions</label>
					<div></div>
					<label htmlFor="WiFiUser" className={styles.label}>
						Wi-Fi username
					</label>
					<input
						id="WiFiUser"
						name="WiFiUser"
						type="text"
						disabled={isPending || isOverlayOpen}
						defaultValue={String(
							stayInfo?.instructions?.wifiName ?? '',
						)}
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
							defaultValue={String(
								stayInfo?.instructions?.wifiPassword ?? '',
							)}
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
					defaultValue={String(
						stayInfo?.instructions.instructions ?? '',
					)}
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

export default EditStay;
