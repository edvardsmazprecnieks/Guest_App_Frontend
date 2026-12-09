import Button from '../../../components/Button/Button.tsx';
import styles from './StayConfirmed.module.css';

function StayConfirmed() {
	return (
		<div className={styles.stayConfirmed}>
			<h2 className={styles.title}>Stay created successfully</h2>
			<p>Stay for Indulis</p>
			<p>From 01.01.2027 08:00</p>
			<p>To 10.01.2027 12:00</p>
			<p>E-mail indulis@epasts.lv</p>
			<div className={styles.deviceSection}>
				<h3>Devices</h3>
				<div className={styles.deviceLine}>
					<p>Bedroom Heating</p>{' '}
					<p>{`(limits 15\u00B0C - 20\u00B0C)`}</p>
				</div>
				<div>
					<p>Washing Machine</p>
				</div>
			</div>
			<div className={styles.linkSection}>
				<Button to="../" className={styles.button}>
					return home
				</Button>
			</div>
		</div>
	);
}

export default StayConfirmed;
