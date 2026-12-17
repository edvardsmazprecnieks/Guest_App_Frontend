const API_URL = import.meta.env.VITE_API_URL ?? '/api';

type StartLoginResult =
	{ ok: true; data: { challenge: string } } | { ok: false; error: string };

type VerifyLoginResult = { ok: true } | { ok: false; error: string };

export type SessionUser = {
	id: number;
	email: string;
	name: string;
	type: 'HOST' | 'GUEST';
};

export async function startLogin(
	email: string,
	password?: string,
): Promise<StartLoginResult> {
	const response = await fetch(`${API_URL}/auth/email/start`, {
		method: 'POST',
		credentials: 'include',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email, password }),
	});

	if (!response.ok)
		return {
			ok: false,
			error: 'Code request failed',
		};

	const data = await response.json().catch(() => null);

	if (typeof data?.challenge !== 'string' || !data.challenge) {
		return {
			ok: false,
			error: 'Code request did not return challenge id.',
		};
	}

	return {
		ok: true,
		data: { challenge: data.challenge },
	};
}

export async function verifyLogin(
	challenge: string,
	code: string,
): Promise<VerifyLoginResult> {
	const response = await fetch(`${API_URL}/auth/email/verify`, {
		method: 'POST',
		credentials: 'include',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ challenge, code }),
	});

	if (!response.ok) {
		return {
			ok: false,
			error: 'Verify code request failed',
		};
	}

	return { ok: true };
}

export async function getCurrentUser(): Promise<SessionUser | null> {
	const res = await fetch(`${API_URL}/auth/me`, {
		method: 'GET',
		credentials: 'include',
		headers: { 'Content-Type': 'application/json' },
	});
	if (res.status === 401) return null;
	if (!res.ok) throw new Error('Authentication check failed');
	return (await res.json()).user;
}

export async function logout(): Promise<void> {
	const response = await fetch(`${API_URL}/auth/logout`, {
		method: 'POST',
		credentials: 'include',
	});
	if (!response.ok && response.status === 204) {
		throw new Error('Logout failed');
	}
}

export async function hostSetupNeeded(): Promise<boolean> {
	const response = await fetch(`${API_URL}/auth/hostsetup`, {
		method: 'GET',
		credentials: 'include',
		headers: { 'Content-Type': 'application/json' },
	});
	if (!response.ok) return false;
	return (await response.json()).needed === true;
}

export async function hostSetup(
	name: string,
	email: string,
	password: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
	const response = await fetch(`${API_URL}/auth/hostsetup`, {
		method: 'POST',
		credentials: 'include',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ name, email, password }),
	});
	if (response.ok) return { ok: true };
	const data = await response.json().catch(() => null);
	return { ok: false, error: data?.error ?? 'Host sign-up failed' };
}
