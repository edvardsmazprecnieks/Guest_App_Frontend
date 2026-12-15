import { Fragment, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import type { Entity } from '../../../services/Entities/entities.api.ts';
import styles from './DevicesOverlay.module.css';

interface DevicesOverlayProps {
	devices: Entity[] | null;
	error: string | null;
	initialSelected: string[];
	onConfirm: (nextSelected: string[]) => void;
	onCancel: () => void;
}

function DevicesOverlay({
	devices,
	error,
	initialSelected,
	onConfirm,
	onCancel,
}: DevicesOverlayProps) {
	const [selected, setSelected] = useState(initialSelected);
	const loading = devices === null && error === null;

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
				{loading && <p>Loading devices..</p>}
				{error && <p>{Error}</p>}
				<table className={styles.devicesTable}>
					<thead>
						<tr>
							<th scope="col">Device name</th>
							<th scope="col">Select</th>
						</tr>
					</thead>
					<tbody>
						{devices.map(({ id, name, limit }) => {
							const isSelected = selected.includes(id);

							return (
								<Fragment key={id}>
									<tr>
										<td>{name}</td>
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
