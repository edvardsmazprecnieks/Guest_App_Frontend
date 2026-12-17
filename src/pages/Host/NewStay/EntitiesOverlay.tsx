import { Fragment, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import type { Entity } from '../../../services/Entities/entities.api.ts';
import styles from './EntitiesOverlay.module.css';

interface EntitiesOverlayProps {
	entities: Entity[] | null;
	error: string | null;
	initialSelected: string[];
	onConfirm: (nextSelected: string[]) => void;
	onCancel: () => void;
}

function EntitiesOverlay({
	entities,
	error,
	initialSelected,
	onConfirm,
	onCancel,
}: EntitiesOverlayProps) {
	const [selected, setSelected] = useState(initialSelected);
	const loading = entities === null && error === null;

	function setEntitySelected(id: string, checked: boolean) {
		setSelected((previous) =>
			checked
				? [...previous, id]
				: previous.filter((selectedId) => selectedId !== id),
		);
	}

	return (
		<div className={styles.overlay}>
			<div className={styles.entitiesOverlay}>
				{loading && <p>Loading entities..</p>}
				{error && <p>{error}</p>}
				{entities?.length === 0 && <p>No assignable entities found.</p>}

				{entities && entities.length > 0 && (
					<table className={styles.entitiesTable}>
						<thead>
							<tr>
								<th scope="col">Entity name</th>
								<th scope="col">Select</th>
							</tr>
						</thead>
						<tbody>
							{/* Reintroduce limits */}
							{entities.map(({ entityId, friendlyName }) => {
								const name = friendlyName || entityId;

								return (
									<Fragment key={entityId}>
										<tr>
											<td>{name}</td>
											<td className={styles.checkboxCell}>
												<input
													type="checkbox"
													aria-label={`Select ${name}`}
													checked={selected.includes(
														entityId,
													)}
													onChange={(event) =>
														setEntitySelected(
															entityId,
															event.currentTarget
																.checked,
														)
													}
												/>
											</td>
										</tr>

										{/*{isSelected && limit && (*/}
										{/*	<tr className={styles.trLimit}>*/}
										{/*		<td*/}
										{/*			className={*/}
										{/*				styles.tdLimitText*/}
										{/*			}*/}
										{/*		>*/}
										{/*			limits*/}
										{/*		</td>*/}
										{/*		<td>*/}
										{/*			<input*/}
										{/*				type="number"*/}
										{/*				aria-label={`${name} lower limit`}*/}
										{/*				min={limit.min}*/}
										{/*				max={limit.max}*/}
										{/*				className={*/}
										{/*					styles.number*/}
										{/*				}*/}
										{/*			/>*/}
										{/*			{' – '}*/}
										{/*			<input*/}
										{/*				type="number"*/}
										{/*				aria-label={`${name} upper limit`}*/}
										{/*				min={limit.min}*/}
										{/*				max={limit.max}*/}
										{/*				className={*/}
										{/*					styles.number*/}
										{/*				}*/}
										{/*			/>*/}
										{/*		</td>*/}
										{/*	</tr>*/}
										{/*)}*/}
									</Fragment>
								);
							})}
						</tbody>
					</table>
				)}
				<div className={styles.buttonsRow}>
					<Button
						type="button"
						disabled={entities === null || error !== null}
						onClick={() => onConfirm(selected)}
					>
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

export default EntitiesOverlay;
