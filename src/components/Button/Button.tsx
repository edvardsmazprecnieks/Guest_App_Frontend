import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import styles from './Button.module.css';

type ButtonProps =
	| ({ to: string } & Omit<ComponentProps<typeof Link>, 'to'>)
	| ({ to?: undefined } & ComponentProps<'button'>);

function Button(props: ButtonProps) {
	const { className = '', ...rest } = props;
	const classes = `${styles.button} ${className}`.trim();

	if (props.to !== undefined) {
		return (
			<Link
				{...(rest as ComponentProps<typeof Link>)}
				className={classes}
			/>
		);
	}
	return (
		<button
			type="button"
			{...(rest as ComponentProps<'button'>)}
			className={classes}
		/>
	);
}

export default Button;
