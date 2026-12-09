import { useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import DevicesOverlay from '../NewStay/DevicesOverlay.tsx';
import styles from './Stay.module.css';

function Stay() {
	const [assignments, setAssignments] = useState<string[]>([]);
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);

	return (
		<div className={styles.stayConfirmed}>
			<p>Stay for Indulis</p>
			<p>From 01.01.2027 08:00</p>
			<p>To 10.01.2027 12:00</p>
			<p>E-mail indulis@epasts.lv</p>
			<div className={styles.deviceSection}>
				<div className={styles.deviceTitleLine}>
					<h3>Devices</h3>
					<Button
						type="button"
						disabled={isOverlayOpen}
						onClick={() => setIsOverlayOpen(true)}
						className={styles.button}
					>
						Add / Remove
					</Button>
				</div>
				<div className={styles.deviceLine}>
					<p>Bedroom Heating</p>{' '}
					<p>{`(limits 15\u00B0C - 20\u00B0C)`}</p>
				</div>
				<div>
					<p>Washing Machine</p>
				</div>
			</div>
			<h3>House instructions</h3>
			<p className={styles.instructions}>
				This is the house information about this house. Please sort the
				trash based on the color of the trash. Please make sure to open
				the windows twice a day. Please take care of everything, of the
				house, of the items, love and enjoy your stay, you deserve it.
			</p>
			<div className={styles.wifiSection}>
				<span>Wi-Fi</span>
				<span>username ThisMyWifi</span>
				<span>password SuperSecurePassword123</span>
			</div>
			<div className={styles.linkSection}>
				<Button to="../" className={styles.button}>
					Edit Stay
				</Button>
				<Button to="../" className={styles.button}>
					Cancel access
				</Button>
				<Button to="../" className={styles.button}>
					Return Home
				</Button>
			</div>
			{isOverlayOpen && (
				<DevicesOverlay
					initialSelected={assignments}
					onConfirm={(nextSelected) => {
						setAssignments(nextSelected);
						setIsOverlayOpen(false);
					}}
					onCancel={() => setIsOverlayOpen(false)}
				/>
			)}
		</div>
	);
}

export default Stay;
