import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import Button from '../../../components/Button/Button.tsx';
import { formatStayDateTime } from '../../../features/DateTime/DateTime.tsx';
import {
	type Entity,
	getStates,
} from '../../../services/Entities/entities.api.ts';
import {
	getStay,
	replaceStayEntities,
} from '../../../services/Stay/stay.api.ts';
import EntitiesOverlay from '../NewStay/EntitiesOverlay.tsx';
import styles from './Stay.module.css';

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

function Stay() {
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);
	const { id } = useParams<'id'>();
	const [stayInfo, setStayInfo] = useState<StayInfo | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [entities, setEntities] = useState<Entity[] | null>(null);
	const [entitiesSaving, setEntitiesSaving] = useState(false);

	useEffect(() => {
		if (!id) return;

		let ignore = false;
		setStayInfo(null);
		setError(null);

		async function loadStayInfo(stayId: number) {
			try {
				const stay = await getStay(stayId);
				if (!ignore) {
					setStayInfo(stay);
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
				if (!ignore) setError('Could not load available entities');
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

	async function saveEntities(nextSelected: string[]) {
		if (entitiesSaving) return;
		setEntitiesSaving(true);
		setError(null);

		try {
			await replaceStayEntities(Number(id), {
				entities: nextSelected,
			});
		} catch {
			setError('Could not save the entity change');
			setEntitiesSaving(false);
			return;
		}

		setIsOverlayOpen(false);
		setStayInfo(null);

		try {
			setStayInfo(await getStay(Number(id)));
		} catch {
			setError('Entity change was saved but the stay reload failed');
		} finally {
			setEntitiesSaving(false);
		}
	}

	if (!id) return <p>Stay ID is missing.</p>;
	if (error) return <p>{error}</p>;
	if (!stayInfo) return <p>Loading stay, please wait...</p>;

	const availableEntityIds = new Set(
		entities?.map(({ entityId }) => entityId),
	);
	const combinedEntities =
		entities === null
			? null
			: [
					...entities,
					...stayInfo.entities
						.filter(
							({ entityId }) => !availableEntityIds.has(entityId),
						)
						.map(({ entityId, friendlyName }) => ({
							entityId,
							friendlyName: `${friendlyName || entityId} (unavailable)`,
						})),
				];

	return (
		<div className={styles.stayConfirmed}>
			<p>Stay for {stayInfo.userName}</p>
			<p>From {formatStayDateTime(stayInfo.stayFrom)}</p>
			<p>To {formatStayDateTime(stayInfo.stayTo)}</p>
			<p>E-mail {stayInfo.userEmail}</p>
			<div className={styles.entitySection}>
				<div className={styles.entityTitleLine}>
					<h3>Entities</h3>
					<Button
						type="button"
						disabled={isOverlayOpen || entitiesSaving}
						onClick={openOverlay}
						className={styles.button}
					>
						Add / Remove
					</Button>
				</div>

				{stayInfo.entities.map(({ friendlyName, entityId, type }) => {
					return (
						<div className={styles.entityLine} key={entityId}>
							<p>{friendlyName || entityId}</p>
							{type === 'heating' && (
								<>
									{' '}
									<p>(limits 15°C - 20°C)</p>
								</>
							)}
						</div>
					);
				})}
			</div>

			{stayInfo.instructions.instructions && (
				<>
					<h3>House instructions</h3>
					<p className={styles.instructions}>
						{stayInfo.instructions.instructions}
					</p>
				</>
			)}
			{(stayInfo.instructions.wifiName ||
				stayInfo.instructions.wifiPassword) && (
				<div className={styles.wifiSection}>
					<span>Wi-Fi</span>
					{stayInfo.instructions.wifiName && (
						<span>username {stayInfo.instructions.wifiName}</span>
					)}
					{stayInfo.instructions.wifiPassword && (
						<span>
							password {stayInfo.instructions.wifiPassword}
						</span>
					)}
				</div>
			)}
			<div className={styles.linkSection}>
				<Button to="./edit" className={styles.button}>
					Edit Stay
				</Button>
				<Button to="../" className={styles.button}>
					Cancel access
				</Button>
				<Button to="../" className={styles.button}>
					Return Home
				</Button>
			</div>
			{isOverlayOpen && (
				<EntitiesOverlay
					entities={combinedEntities}
					initialSelected={stayInfo.entities.map(
						({ entityId }) => entityId,
					)}
					error={error}
					onConfirm={(nextSelected) => {
						void saveEntities(nextSelected);
					}}
					onCancel={() => setIsOverlayOpen(false)}
				/>
			)}
		</div>
	);
}

export default Stay;
