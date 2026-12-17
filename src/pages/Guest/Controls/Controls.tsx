import { useCallback, useEffect, useState } from 'react';
import { useOutletContext, useParams } from 'react-router';
import Button from '../../../components/Button/Button.tsx';
import Heating from '../../../components/Control/Heating.tsx';
import OnOff from '../../../components/Control/OnOff.tsx';
import type { SessionUser } from '../../../services/Auth/auth.api.ts';
import {
	type Entity,
	setLight,
} from '../../../services/Entities/entities.api.ts';
import { getGuestStayByUserId } from '../../../services/Stay/stay.api.ts';
import styles from './Controls.module.css';

type DefaultState = 'on' | 'off';

function asOnOff(value: string | undefined): DefaultState {
	return value === 'on' ? 'on' : 'off';
}

function Controls() {
	const [entities, setEntities] = useState<Entity[]>([]);
	const [newState, setNewState] = useState<Record<string, 'on' | 'off'>>({});
	const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(
		'loading',
	);
	const [saving, setSaving] = useState(false);
	const user = useOutletContext<SessionUser>();

	const loadStay = useCallback(async () => {
		setStatus('loading');
		try {
			if (!user.id) {
				setStatus('error');
				return;
			}
			const stay = await getGuestStayByUserId(Number(user.id));
			const entities = stay.entities as Entity[];

			setEntities(entities);

			const next: Record<string, DefaultState> = {};
			for (const entity of entities) {
				next[entity.entityId] = asOnOff(entity.state?.state);
			}
			setNewState(next);
			setStatus('ready');
		} catch (error) {
			console.error(error);
			setStatus('error');
		}
	}, [user.id]);

	useEffect(() => {
		void loadStay();
	}, [loadStay]);

	async function applyChanges() {
		setSaving(true);
		try {
			const changed = entities.filter(
				(entity) => newState[entity.entityId] !== entity.state?.state,
			);
			await Promise.all(
				changed.map((entity) =>
					setLight(entity.entityId, newState[entity.entityId]),
				),
			);
			await loadStay();
		} catch {
			setStatus('error');
		} finally {
			setSaving(false);
		}
	}

	return (
		<>
			<div className={styles.topBar}>
				<Button to="../" className={styles.button}>
					Back
				</Button>
				<h2>Controls</h2>
				<Button
					type="button"
					className={styles.button}
					onClick={loadStay}
				>
					Refresh
				</Button>
			</div>

			{status === 'loading' && <p>Loading...</p>}
			{status === 'error' && <p>Could not load or update controls.</p>}
			{status === 'ready' && entities.length === 0 && (
				<p>No lights are assigned to this stay.</p>
			)}

			{entities.map((entity) =>
				entity.type === 'thermostat' ? (
					<Heating key={entity.id} />
				) : (
					<OnOff
						key={entity.id}
						name={entity.friendlyName}
						current={entity.state?.state ?? 'unknown'}
						desired={newState[entity.entityId] ?? 'off'}
						onChange={(state) =>
							setNewState((current) => ({
								...current,
								[entity.entityId]: state,
							}))
						}
					/>
				),
			)}
			<Button
				className={`${styles.button} ${styles.applyButton}`}
				type="button"
				onClick={applyChanges}
				disabled={saving || status !== 'ready'}
			>
				{saving ? 'Applying...' : 'Apply'}
			</Button>
		</>
	);
}

export default Controls;
