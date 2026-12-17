import { useEffect, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import StayTable, {
	type StayRow,
} from '../../../components/StayTable/StayTable.tsx';
import { getAllStaysPaginated } from '../../../services/Stay/stay.api.ts';
import styles from './AllGuests.module.css';

function AllGuests() {
	const [stays, setStays] = useState<StayRow[]>([]);
	const [page, setPage] = useState<number>(1);
	const [pageToLoad, setPageToLoad] = useState<number>(1);
	const [pageCount, setPageCount] = useState<number>(1);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	const [searchInput, setSearchInput] = useState('');
	const [dateInput, setDateInput] = useState('');
	const [search, setSearch] = useState('');
	const [date, setDate] = useState('');

	useEffect(() => {
		const controller = new AbortController();
		const { signal } = controller;

		setLoading(true);
		setError(null);

		async function loadStays() {
			try {
				const { staysData, page, pageCount } =
					await getAllStaysPaginated(pageToLoad, {
						search,
						date,
						signal,
					});

				if (signal.aborted) return;

				setStays(staysData);
				setPage(page);
				setPageCount(pageCount);
			} catch {
				if (!signal.aborted) setError('Could not load upcoming stays');
			} finally {
				if (!signal.aborted) setLoading(false);
			}
		}

		void loadStays();

		return () => controller.abort();
	}, [pageToLoad, search, date]);
	return (
		<>
			<div className={styles.searchAndDateBar}>
				<form
					onSubmit={(event) => {
						event.preventDefault();
						setSearch(searchInput.trim());
						setPageToLoad(1);
					}}
				>
					<input
						type="search"
						aria-label="Search guest name"
						placeholder="Search guest name / title"
						value={searchInput}
						onChange={(event) => setSearchInput(event.target.value)}
					/>
					<Button type="submit" className={styles.button}>
						Search
					</Button>
				</form>
				<form
					className={styles.dateBar}
					onSubmit={(event) => {
						event.preventDefault();
						setDate(dateInput);
						setPageToLoad(1);
					}}
				>
					<label htmlFor="date-filter">Jump to stay date</label>
					<input
						id="date-filter"
						type="date"
						value={dateInput}
						onChange={(event) => setDateInput(event.target.value)}
					/>
					<Button type="submit" className={styles.button}>
						Jump
					</Button>
				</form>
			</div>
			<div className={styles.tableHeadingBar}>
				<h3 className={styles.tableHeading}>All stays</h3>
				{(search || date) && (
					<Button
						type="button"
						className={`${styles.button} ${styles.clearButton}`}
						onClick={() => {
							setSearchInput('');
							setDateInput('');
							setSearch('');
							setDate('');
							setPageToLoad(1);
						}}
					>
						Clear filters
					</Button>
				)}
				<Button
					className={`${styles.button} ${styles.addGuestButton}`}
					to="../add-stay"
				>
					+ Guest
				</Button>
			</div>
			{loading ? (
				<p>Loading stays...</p>
			) : error ? (
				<p>{error}</p>
			) : stays.length === 0 ? (
				<p>
					{search || date
						? 'No matching stays found. Try clearing filters.'
						: 'No stays added yet'}
				</p>
			) : (
				<>
					<StayTable stays={stays} />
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

export default AllGuests;
