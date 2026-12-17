const API_URL = import.meta.env.VITE_API_URL ?? '/api';

export async function getAuditPaginated(
	page = 1,
	{
		search = '',
		result = 'all',
		signal,
	}: { search?: string; result?: string; signal?: AbortSignal } = {},
) {
	const params = new URLSearchParams({ page: String(page) });
	if (search) params.set('search', search);
	if (result !== 'all') params.set('result', result);
	const res = await fetch(`${API_URL}/audit?${params}`, {
		credentials: 'include',
		signal,
	});
	if (!res.ok) throw new Error('Failed to fetch audit log');
	return res.json();
}
