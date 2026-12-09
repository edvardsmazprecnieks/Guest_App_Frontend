import Button from '../../../components/Button/Button.tsx';
import styles from './Info.module.css';

function Info() {
	return (
		<div>
			<h2 className={styles.title}>House information</h2>
			<div className={styles.wifiInfo}>
				<h3>WiFi</h3>
				<p>Name: MyHouseWiFi</p>
				<p>Password: MySafePassword123</p>
			</div>
			<p>
				This is the house information about this house. Please sort the
				trash based on the color of the trash. Please make sure to open
				the windows twice a day. Please take care of everything, of the
				house, of the items, love and enjoy your stay, you deserve it.
			</p>
			<Button to="../" className={styles.button}>
				Go Back
			</Button>
		</div>
	);
}

export default Info;
