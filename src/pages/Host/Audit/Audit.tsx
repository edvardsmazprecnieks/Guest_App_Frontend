import { useEffect, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import { getAuditPaginated } from '../../../services/Audit/audit.api.ts';
import styles from './Audit.module.css';

type AuditRow = {
	id: number;
	timestamp: string;
	guestName: string;
	entityName: string;
	result: boolean;
	action: string;
};

function Audit() {
	const [rows, setRows] = useState<AuditRow[]>([]);
	const [page, setPage] = useState(1);
	const [pageToLoad, setPageToLoad] = useState(1);
	const [pageCount, setPageCount] = useState(1);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [searchInput, setSearchInput] = useState('');
	const [search, setSearch] = useState('');
	const [result, setResult] = useState('all');
	const [refreshKey, setRefreshKey] = useState(0);
	const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

	useEffect(() => {
		const controller = new AbortController();
		const { signal } = controller;
		setLoading(true);
		setError(null);

		async function load() {
			try {
				const data = await getAuditPaginated(pageToLoad, {
					search,
					result,
					signal,
				});
				if (signal.aborted) return;
				setRows(data.auditData);
				setPage(data.page);
				setPageCount(data.pageCount);
				setLastRefresh(new Date());
			} catch {
				if (!signal.aborted) setError('Could not load audit log');
			} finally {
				if (!signal.aborted) setLoading(false);
			}
		}
		void load();
		return () => controller.abort();
	}, [pageToLoad, search, result, refreshKey]);
	return (
		<>
			<div className={styles.titleBar}>
				<h2>Audit Log</h2>
				<Button
					type="button"
					className={styles.refreshButton}
					onClick={() => setRefreshKey((key) => key + 1)}
				>
					Refresh
				</Button>
			</div>
			<div className={styles.filterBar}>
				<form
					className={styles.search}
					onSubmit={(event) => {
						event.preventDefault();
						setSearch(searchInput.trim());
						setPageToLoad(1);
					}}
				>
					<input
						type="search"
						id="guest-search"
						value={searchInput}
						onChange={(event) => setSearchInput(event.target.value)}
					/>
					<button type="submit">Search</button>
				</form>
				{/*<div className={styles.resultFilter}>*/}
				{/*	<label htmlFor="result-select">Result</label>*/}
				{/*	<select id="result-select" name="result-select">*/}
				{/*		<option value="all">All</option>*/}
				{/*		<option value="success">Success</option>*/}
				{/*		<option value="failure">Failure</option>*/}
				{/*		/!*<option value="outside-limit">Outside Limit</option>*!/*/}
				{/*	</select>*/}
				{/*</div>*/}
				<p>
					{lastRefresh
						? `Last refresh ${lastRefresh.toLocaleTimeString('de-DE')}`
						: ''}
				</p>
			</div>
			{loading ? (
				<p>Loading audit log...</p>
			) : error ? (
				<p>{error}</p>
			) : rows.length === 0 ? (
				<p>No audit entries found.</p>
			) : (
				<>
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
							{rows.map((row) => (
								<tr key={row.id}>
									<td>
										{new Date(row.timestamp).toLocaleString(
											'de-DE',
										)}
									</td>
									<td>{row.guestName}</td>
									<td>{row.entityName}</td>
									<td>
										{row.result ? 'Success' : 'Failure'}
									</td>
									<td>{row.action}</td>
								</tr>
							))}
						</tbody>
					</table>
					<div className={styles.previousAndNextContainer}>
						<Button
							className={styles.button}
							type="button"
							disabled={page <= 1}
							onClick={() => setPageToLoad(page - 1)}
						>
							Previous
						</Button>
						<p>
							Page {page} / {pageCount}
						</p>
						<Button
							className={styles.button}
							type="button"
							disabled={page >= pageCount}
							onClick={() => setPageToLoad(page + 1)}
						>
							Next
						</Button>
					</div>
				</>
			)}
		</>
	);
}

export default Audit;
