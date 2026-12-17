const API_URL = import.meta.env.VITE_API_URL ?? '/api';

export async function getUpcomingStays() {
	const res = await fetch(`${API_URL}/stays/upcoming`, {
		credentials: 'include',
		method: 'GET',
	});
	if (!res.ok) throw new Error('Failed to fetch upcoming stays');
	return res.json();
}

export async function getAllStaysPaginated(
	page = 1,
	{
		search = '',
		date = '',
		signal,
	}: { search?: string; date?: string; signal?: AbortSignal } = {},
) {
	const params = new URLSearchParams({ page: String(page) });
	if (search) params.set('search', search);
	if (date) params.set('date', date);
	const res = await fetch(`${API_URL}/stays/all?${params}`, {
		credentials: 'include',
		signal,
	});
	if (!res.ok) throw new Error('Failed to fetch stays');
	return res.json();
}

export async function getStay(id: number) {
	const res = await fetch(`${API_URL}/stays/${id}`, {
		method: 'GET',
		credentials: 'include',
	});
	if (!res.ok) throw new Error('Failed to fetch stay');
	return res.json();
}

type CreateStayInput = {
	name: string;
	email: string;
	arrivalTime: string;
	departureTime: string;
	instructionsId?: number;
	wifiName?: string;
	wifiPassword?: string;
	instructions?: string;
	entities: { haEntity: string }[];
};

type EditStayInput = {
	arrivalTime?: string;
	departureTime?: string;
	instructionsId?: number;
	wifiName?: string;
	wifiPassword?: string;
	instructions?: string;
	entities?: { haEntity: string }[];
};

export async function createStay(input: CreateStayInput): Promise<number> {
	const res = await fetch(`${API_URL}/stays/add`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(input),
		credentials: 'include',
	});

	if (!res.ok) throw new Error('Failed to create stay');

	const json: { stay: { id: number } } = await res.json();
	return json.stay.id;
}

export async function editStay(
	input: EditStayInput,
	stayId: number,
): Promise<void> {
	const res = await fetch(`${API_URL}/stays/${stayId}/edit`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(input),
		credentials: 'include',
	});

	if (!res.ok) throw new Error('Failed to edit stay');
}

type ReplaceStayEntitiesInput = {
	entities: string[];
};

export async function replaceStayEntities(
	stayId: number,
	input: ReplaceStayEntitiesInput,
): Promise<void> {
	const res = await fetch(`${API_URL}/stays/${stayId}/entities`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(input),
		credentials: 'include',
	});

	if (!res.ok) throw new Error('Entity exchange failed');
}

export async function getGuestStayByUserId(userId: number) {
	const res = await fetch(`${API_URL}/guest/stay/${userId}`, {
		method: 'GET',
		credentials: 'include',
	});
	if (!res.ok) throw new Error('Failed to fetch stay');
	return res.json();
}
