import { useEffect, useState } from 'react';

const timeFormat = new Intl.DateTimeFormat('de-DE', {
	day: '2-digit',
	month: '2-digit',
	year: 'numeric',
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23',
});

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
