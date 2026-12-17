import { useEffect, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import Clock from '../../../components/Clock/Clock.tsx';
import StayTable, {
	type StayRow,
} from '../../../components/StayTable/StayTable.tsx';
import { getUpcomingStays } from '../../../services/Stay/stay.api.ts';
import styles from './Home.module.css';

function Home() {
	const [stays, setStays] = useState<StayRow[]>([]);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		setError(null);
		async function loadStays() {
			try {
				const upcomingStays = await getUpcomingStays();
				setStays(upcomingStays);
			} catch (error) {
				console.log(error);
				setError('Could not load upcoming stays');
			}
		}

		void loadStays();

		return () => {};
	}, []);

	if (error) return <p>{error}</p>;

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
			{!stays || stays.length === 0 ? (
				<p>Currently no ongoing or upcoming stays.</p>
			) : (
				<StayTable stays={stays} />
			)}
		</div>
	);
}

export default Home;
