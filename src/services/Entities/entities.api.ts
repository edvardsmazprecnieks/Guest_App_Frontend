const API_URL = import.meta.env.VITE_API_URL ?? '/api';

export type Entity = {
	id?: number;
	entityId: string;
	friendlyName: string;
	type?: string;
	state?: { state?: string } | null;
};

export async function getStates(): Promise<Entity[]> {
	const res = await fetch(`${API_URL}/states`, {
		method: 'GET',
		credentials: 'include',
	});
	if (!res.ok) throw new Error('Failed to fetch states');
	const json = await res.json();
	return json.data;
}

export async function setLight(entityId: string, state: 'on' | 'off') {
	const res = await fetch(`${API_URL}/states/lights`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ entityId, state }),
		credentials: 'include',
	});
	if (!res.ok) throw new Error('Failed to update light');
	return await res.json();
}
