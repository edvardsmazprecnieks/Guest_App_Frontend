import Button from '../../../components/Button/Button.tsx';
import Heating from '../../../components/Control/Heating.tsx';
import OnOff from '../../../components/Control/OnOff.tsx';
import styles from './Controls.module.css';

function Controls() {
	return (
		<>
			<div className={styles.topBar}>
				<Button to="../" className={styles.button}>
					Back
				</Button>
				<h2>Controls</h2>
				<Button type="button" className={styles.button}>
					Refresh
				</Button>
			</div>
			<Heating />
			<OnOff />
			<Button
				className={`${styles.button} ${styles.applyButton}`}
				type="button"
			>
				Apply
			</Button>
		</>
	);
}

export default Controls;
