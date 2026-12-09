import Button from '../../../components/Button/Button.tsx';
import Clock from '../../../components/Clock/Clock.tsx';
import StayTable, {
	type StayRow,
} from '../../../components/StayTable/StayTable.tsx';
import styles from './Home.module.css';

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

function Home() {
	return (
		<div className={styles.homePage}>
			<div className={styles.topBar}>
				<h2>Welcome Host!</h2>
				<div className={styles.currentTime}>
					<p>
						Current Time:&nbsp;
						<Clock />
					</p>
				</div>
			</div>
			<div className={styles.tableHeadingBar}>
				<h3 className={styles.tableHeading}>
					Current and upcoming stays
				</h3>
				<Button className={styles.button} type="button" to="./add-stay">
					+ Guest
				</Button>
			</div>
			<StayTable stays={mockStays} />
		</div>
	);
}

export default Home;
