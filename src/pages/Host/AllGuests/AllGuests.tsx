import StayTable, {
	type StayRow,
} from '../../../components/StayTable/StayTable.tsx';
import Button from '../../../components/Button/Button.tsx';
import styles from './AllGuests.module.css';

const mockStays: StayRow[] = [
	{
		id: 1,
		guestName: 'Agnese',
		dateRange: '16.11.2026, 17:30 – 27.11.2026, 21:00',
	},
	{
		id: 2,
		guestName: 'Anna',
		dateRange: '26.11.2026, 18:30 – 30.11.2026, 07:00',
	},
	{
		id: 3,
		guestName: 'Wilhelm',
		dateRange: '05.12.2026, 01:30 – 11.12.2026, 09:00',
	},
	{
		id: 4,
		guestName: 'Agnese',
		dateRange: '16.11.2026, 17:30 – 27.11.2026, 21:00',
	},
	{
		id: 5,
		guestName: 'Anna',
		dateRange: '26.11.2026, 18:30 – 30.11.2026, 07:00',
	},
];

function AllGuests() {
	return (
		<>
			<div className={styles.searchAndDateBar}>
				<div>
					<input type="search" />
					<Button type="submit" className={styles.button}>
						Search
					</Button>
				</div>
				<div className={styles.dateBar}>
					<p>Jump to date</p>
					<input type="date" />
					<Button type="submit" className={styles.button}>
						Jump
					</Button>
				</div>
			</div>
			<div className={styles.tableHeadingBar}>
				<h3 className={styles.tableHeading}>All stays</h3>
				<Button className={styles.button} to="../add-stay">
					+ Guest
				</Button>
			</div>
			<StayTable stays={mockStays} />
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

export default AllGuests;
