export const timeFormat = new Intl.DateTimeFormat('de-DE', {
	day: '2-digit',
	month: '2-digit',
	year: 'numeric',
	hour: '2-digit',
	minute: '2-digit',
	hourCycle: 'h23',
});

export function formatStayDateTime(
	dateTimeValue: string | null | undefined,
): string {
	if (!dateTimeValue) return '';
	const dateTime = new Date(dateTimeValue);
	if (Number.isNaN(dateTime.getTime())) return '';
	return timeFormat.format(dateTime).replace(',', '');
}
