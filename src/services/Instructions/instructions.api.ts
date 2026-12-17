const API_URL = import.meta.env.VITE_API_URL ?? '/api';

export async function getInstructionsByUserId(userId: number) {
	const res = await fetch(`${API_URL}/instructions/user/${userId}`, {
		method: 'GET',
		credentials: 'include',
	});
	if (!res.ok) throw new Error('Failed to fetch stay');
	return res.json();
}
