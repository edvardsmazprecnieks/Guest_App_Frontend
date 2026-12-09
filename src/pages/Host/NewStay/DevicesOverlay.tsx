import { Fragment, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import styles from './DevicesOverlay.module.css';

interface DevicesOverlayProps {
	initialSelected: string[];
	onConfirm: (nextSelected: string[]) => void;
	onCancel: () => void;
}

interface Device {
	id: string;
	name: string;
	room: string;
	limit?: { min: number; max: number };
}

const devices: Device[] = [
	{
		id: 'bedroom-heating',
		name: 'Bedroom Heating',
		room: 'Bedroom',
		limit: { min: 15, max: 30 },
	},
	{
		id: 'bedroom-light',
		name: 'Bedroom light',
		room: 'Bedroom',
	},
	{
		id: 'washing-machine',
		name: 'Washing machine',
		room: 'Bathroom',
	},
];

function DevicesOverlay({
	initialSelected,
	onConfirm,
	onCancel,
}: DevicesOverlayProps) {
	const [selected, setSelected] = useState(initialSelected);

	function setDeviceSelected(id: string, checked: boolean) {
		setSelected((previous) =>
			checked
				? [...previous, id]
				: previous.filter((selectedId) => selectedId !== id),
		);
	}

	return (
		<div className={styles.overlay}>
			<div className={styles.devicesOverlay}>
				<table className={styles.devicesTable}>
					<thead>
						<tr>
							<th scope="col">Device name</th>
							<th scope="col">Room</th>
							<th scope="col">Select</th>
						</tr>
					</thead>
					<tbody>
						{devices.map(({ id, name, room, limit }) => {
							const isSelected = selected.includes(id);

							return (
								<Fragment key={id}>
									<tr>
										<td>{name}</td>
										<td>{room}</td>
										<td className={styles.checkboxCell}>
											<input
												type="checkbox"
												aria-label={`Select ${name}`}
												checked={isSelected}
												onChange={(event) =>
													setDeviceSelected(
														id,
														event.currentTarget
															.checked,
													)
												}
											/>
										</td>
									</tr>

									{isSelected && limit && (
										<tr className={styles.trLimit}>
											<td></td>
											<td className={styles.tdLimitText}>
												limits
											</td>
											<td>
												<input
													type="number"
													aria-label={`${name} lower limit`}
													min={limit.min}
													max={limit.max}
													className={styles.number}
												/>
												{' – '}
												<input
													type="number"
													aria-label={`${name} upper limit`}
													min={limit.min}
													max={limit.max}
													className={styles.number}
												/>
											</td>
										</tr>
									)}
								</Fragment>
							);
						})}
					</tbody>
				</table>
				<div className={styles.buttonsRow}>
					<Button type="button" onClick={onConfirm}>
						Save
					</Button>
					<Button type="button" onClick={onCancel}>
						Cancel
					</Button>
				</div>
			</div>
		</div>
	);
}

export default DevicesOverlay;
