import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';

export async function POST({ request, fetch }) {
	const body = await request.json().catch(() => null);

	if (!body?.username || !body?.password) {
		return json({ message: 'Missing username/password' }, { status: 400 });
	}

	const baseUrl = env.VITE_PRIVATE_API_URL;
	if (!baseUrl) {
		return json({ message: 'VITE_PRIVATE_API_URL missing' }, { status: 500 });
	}

	const res = await fetch(`${baseUrl}/auth/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		return json({ message: text || 'Login failed' }, { status: res.status });
	}

	const authHeader = res.headers.get('authorization') || res.headers.get('Authorization');
	const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

	const user = await res.json().catch(() => ({}));

	return json({ token, user });
}