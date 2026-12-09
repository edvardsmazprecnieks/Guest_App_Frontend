import Button from '../Button/Button.tsx';
import styles from './StayTable.module.css';

export type StayRow = {
	id: number;
	guestName: string;
	dateRange: string;
};

export default function StayTable({ stays }: { stays: readonly StayRow[] }) {
	return (
		<div className={styles.tableContainer}>
			<table className={styles.table}>
				<thead>
					<tr>
						<th scope="col">Guest name / title</th>
						<th scope="col">Stay dates & time</th>
						<th scope="col"></th>
					</tr>
				</thead>
				<tbody>
					{stays.map(({ id, guestName, dateRange }) => (
						<tr key={id}>
							<th scope="row">{guestName}</th>
							<td>{dateRange}</td>
							<td>
								<Button
									className={styles.button}
									to={`/host/stay/${id}`}
								>
									Open
								</Button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
