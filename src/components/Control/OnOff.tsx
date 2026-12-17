import Button from '../Button/Button.tsx';
import styles from './Control.module.css';

type OnOffProps = {
	name: string;
	current: string;
	desired: 'on' | 'off';
	onChange: (state: 'on' | 'off') => void;
};

export default function OnOff({
	name,
	current,
	desired,
	onChange,
}: OnOffProps) {
	return (
		<div className={styles.container}>
			<h3>{name}</h3>
			<table>
				<tbody>
					<tr>
						<td>Current state</td>
						<td>{current}</td>
					</tr>
				</tbody>
			</table>
			<div className={styles.buttonRow}>
				<Button
					type="button"
					className={`${styles.button} ${styles.textButton}`}
					onClick={() => onChange('off')}
				>
					Off
				</Button>
				<p>{desired === 'on' ? 'On' : 'Off'}</p>
				<Button
					type="button"
					className={`${styles.button} ${styles.textButton}`}
					onClick={() => onChange('on')}
				>
					On
				</Button>
			</div>
		</div>
	);
}
