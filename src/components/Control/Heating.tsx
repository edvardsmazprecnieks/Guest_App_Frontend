import Button from '../Button/Button.tsx';
import styles from './Control.module.css';

export default function Heating() {
	return (
		<div className={styles.container}>
			<h3>Bedroom Heating</h3>
			<table>
				<tbody>
					<tr>
						<td>Current room temperature</td>
						<td>{`20.0\u00B0C`}</td>
					</tr>
					<tr>
						<td>Current state</td>
						<td>On</td>
					</tr>
					<tr>
						<td>Current target</td>
						<td>{`19.5\u00B0C`}</td>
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
			<div className={styles.buttonRow}>
				<Button
					type="button"
					className={`${styles.button} ${styles.signButton}`}
				>
					-
				</Button>
				<p>{`[ 19.5\u00B0C ]`}</p>
				<Button
					type="button"
					className={`${styles.button} ${styles.signButton}`}
				>
					+
				</Button>
			</div>
		</div>
	);
}
