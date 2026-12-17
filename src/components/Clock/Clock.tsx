import { useEffect, useState } from 'react';
import { timeFormat } from '../../features/DateTime/DateTime.tsx';

export default function Clock() {
	const [now, setNow] = useState(() => new Date());

	useEffect(() => {
		const timer = window.setInterval(() => {
			setNow(new Date());
		}, 5000);

		return () => window.clearInterval(timer);
	}, []);

	return <time dateTime={now.toISOString()}>{timeFormat.format(now)}</time>;
}
