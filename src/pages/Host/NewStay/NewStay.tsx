import { useActionState, useState } from 'react';
import Button from '../../../components/Button/Button.tsx';
import DevicesOverlay from './DevicesOverlay.tsx';
import styles from './NewStay.module.css';

async function saveStay(
	prevState: { error?: string } | null,
	formData: FormData,
) {
	const name = formData.get('name')?.toString().trim();

	if (!name) {
		return { error: 'Please enter a name of your guest!' };
	}
	// await fetch("/api/profile", {method: "POST", body: formData });
	return { error: undefined };
}

function NewStay() {
	const [state, formAction, isPending] = useActionState(saveStay, null);
	const [showWiFiKey, setShowWiFiKey] = useState(false);
	const [assignments, setAssignments] = useState<string[]>([]);
	const [isOverlayOpen, setIsOverlayOpen] = useState(false);

	return (
		<div className={styles.page}>
			<form action={formAction} className={styles.form}>
				<div className={styles.gridForm}>
					<label htmlFor="name" className={styles.label}>
						Name / label
					</label>
					<input
						id="name"
						name="name"
						type="text"
						disabled={isPending || isOverlayOpen}
					/>
					<label htmlFor="timeFrom" className={styles.label}>
						Stay from
					</label>
					<input
						id="timeFrom"
						name="timeFrom"
						type="datetime-local"
						disabled={isPending || isOverlayOpen}
					/>
					<label htmlFor="timeTo" className={styles.label}>
						Stay until
					</label>
					<input
						id="timeTo"
						name="timeTo"
						type="datetime-local"
						disabled={isPending || isOverlayOpen}
					/>
					<label htmlFor="email" className={styles.label}>
						E-mail
					</label>
					<input
						id="email"
						name="email"
						type="email"
						disabled={isPending || isOverlayOpen}
					/>
				</div>
				<Button
					type="button"
					disabled={isPending || isOverlayOpen}
					onClick={() => setIsOverlayOpen(true)}
					className={styles.button}
				>
					Select devices / entities
				</Button>
				<div className={styles.gridForm}>
					<label htmlFor="instructions">House instructions</label>
					<Button type="button" disabled={isPending || isOverlayOpen}>
						Use last used instructions
					</Button>
					<label htmlFor="WiFiUser" className={styles.label}>
						Wi-Fi username
					</label>
					<input
						id="WiFiUser"
						name="WiFiUser"
						type="text"
						disabled={isPending || isOverlayOpen}
					/>
					<label htmlFor="WiFiPass" className={styles.label}>
						Wi-Fi password
					</label>
					<div className={styles.inputWithButton}>
						<input
							id="WiFiPass"
							name="WiFiPass"
							type="text"
							autoComplete="off"
							spellCheck={false}
							autoCapitalize="off"
							style={
								{
									WebkitTextSecurity: showWiFiKey
										? 'none'
										: 'disc',
								} as React.CSSProperties
							}
							disabled={isPending || isOverlayOpen}
						/>
						<Button
							type="button"
							disabled={isPending || isOverlayOpen}
							onClick={() => setShowWiFiKey((prev) => !prev)}
						>
							{showWiFiKey ? 'Hide' : 'Show'}
						</Button>
					</div>
				</div>
				<textarea
					id="instructions"
					name="instructions"
					disabled={isPending || isOverlayOpen}
					className={styles.instructions}
					rows={5}
					placeholder={
						'Enter house instructions (like, how to sort trash etc.) here...'
					}
				/>
				<Button
					type="submit"
					disabled={isOverlayOpen}
					className={styles.button}
				>
					Save
				</Button>
				<Button className={styles.button} to="../confirmed">
					Save
				</Button>
			</form>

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

export default NewStay;
