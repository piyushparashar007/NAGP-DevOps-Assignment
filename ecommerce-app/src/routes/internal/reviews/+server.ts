import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';

export async function POST({ request, fetch }) {
	const baseUrl = env.VITE_PRIVATE_API_URL;
	if (!baseUrl) return json({ message: 'VITE_PRIVATE_API_URL missing' }, { status: 500 });

	const authHeader = request.headers.get('authorization');
	if (!authHeader) return json({ message: 'Missing Authorization header' }, { status: 401 });

	const body = await request.json().catch(() => null);

	const res = await fetch(`${baseUrl}/reviews/users/me`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: authHeader
		},
		body: JSON.stringify(body)
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		return json({ message: text || 'Failed to submit review' }, { status: res.status });
	}

	const data = await res.json();
	return json(data);
}