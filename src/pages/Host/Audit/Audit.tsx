import Button from '../../../components/Button/Button.tsx';
import styles from './Audit.module.css';

function Audit() {
	return (
		<>
			<div className={styles.titleBar}>
				<h2>Audit Log</h2>
				<Button type="button" className={styles.refreshButton}>
					Refresh
				</Button>
			</div>
			<div className={styles.filterBar}>
				<div className={styles.search}>
					<label htmlFor="guest-search">Search</label>
					<input type="search" id="guest-search" />
				</div>
				<div className={styles.resultFilter}>
					<label htmlFor="result-select">Result</label>
					<select id="result-select" name="result-select">
						<option value="all">All</option>
						<option value="success">Success</option>
						<option value="failure">Failure</option>
						<option value="outside-limit">Outside Limit</option>
					</select>
				</div>
				<p>Last refresh 5 minutes ago</p>
			</div>
			<table className={styles.table}>
				<thead>
					<tr>
						<th scope="col">Time</th>
						<th scope="col">Guest</th>
						<th scope="col">Entity</th>
						<th scope="col">Result</th>
						<th scope="col">Action</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>17.10.2026 19:01:52</td>
						<td>Agnese</td>
						<td>Bedroom heating</td>
						<td>Success</td>
						<td>On, 19.5</td>
					</tr>
					<tr>
						<td>16.10.2026 11:15:01</td>
						<td>Agnese</td>
						<td>Bedroom heating</td>
						<td>Outside limit</td>
						<td>On, 27.0</td>
					</tr>
					<tr>
						<td>12.10.2026 14:34:29</td>
						<td>CleaningCo</td>
						<td>Bedroom light</td>
						<td>Failure</td>
						<td>On</td>
					</tr>
					<tr>
						<td>17.10.2026 19:01:52</td>
						<td>Agnese</td>
						<td>Bedroom heating</td>
						<td>Success</td>
						<td>On, 19.5</td>
					</tr>
					<tr>
						<td>16.10.2026 11:15:01</td>
						<td>Agnese</td>
						<td>Bedroom heating</td>
						<td>Outside limit</td>
						<td>On, 27.0</td>
					</tr>
					<tr>
						<td>12.10.2026 14:34:29</td>
						<td>CleaningCo</td>
						<td>Bedroom light</td>
						<td>Failure</td>
						<td>On</td>
					</tr>
				</tbody>
			</table>
			<div className={styles.previousAndNextContainer}>
				<Button className={styles.button} type="button">
					Previous
				</Button>
				<p>Page 2 / 5</p>
				<Button className={styles.button} type="button">
					Next
				</Button>
			</div>
		</>
	);
}

export default Audit;
