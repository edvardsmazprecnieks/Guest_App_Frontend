import Button from '../../../components/Button/Button.tsx';
import styles from './Home.module.css';

function Home() {
	return (
		<div>
			<h2 className={styles.welcome}>Welcome, Anna!</h2>
			<div className={styles.selectionContainer}>
				<Button to="./controls" className={styles.button}>
					Controls
				</Button>
				<p>Control the entities assigned to your stay</p>
			</div>
			<div className={styles.selectionContainer}>
				<Button to="./home-info" className={styles.button}>
					Home info
				</Button>
				<p>
					See Wi-Fi credentials and other important info about the
					stay
				</p>
			</div>
		</div>
	);
}

export default Home;
