import Button from '../Button/Button.tsx';
import styles from './Control.module.css';

export default function OnOff() {
	return (
		<div className={styles.container}>
			<h3>Bedroom Light</h3>
			<table>
				<tbody>
					<tr>
						<td>Current state</td>
						<td>On</td>
					</tr>
				</tbody>
			</table>
			<div className={styles.buttonRow}>
				<Button
					type="button"
					className={`${styles.button} ${styles.textButton}`}
				>
					Off
				</Button>
				<p>On</p>
				<Button
					type="button"
					className={`${styles.button} ${styles.textButton}`}
				>
					On
				</Button>
			</div>
		</div>
	);
}
