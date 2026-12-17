const API_URL = import.meta.env.VITE_API_URL ?? '/api';

type StartLoginResult =
	{ ok: true; data: { challenge: string } } | { ok: false; error: string };

export async function startLogin(email: string): Promise<StartLoginResult> {
	const response = await fetch(`${API_URL}/auth/email/start`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email }),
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

type VerifyLoginResult = { ok: true } | { ok: false; error: string };

export async function verifyLogin(
	challenge: string,
	code: string,
): Promise<VerifyLoginResult> {
	const response = await fetch(`${API_URL}/auth/email/verify`, {
		method: 'POST',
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
