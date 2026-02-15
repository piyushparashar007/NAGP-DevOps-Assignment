import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';

export async function GET({ params, fetch, request }) {
	const baseUrl = env.VITE_PRIVATE_API_URL;
	if (!baseUrl) return json({ message: 'VITE_PRIVATE_API_URL missing' }, { status: 500 });

	const id = params.id;
	if (!id) return json({ message: 'Missing product id' }, { status: 400 });

	const authHeader = request.headers.get('authorization') || '';

	const res = await fetch(`${baseUrl}/reviews/products/${id}`, {
		headers: authHeader ? { Authorization: authHeader } : {}
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		return json({ message: text || 'Failed to fetch reviews' }, { status: res.status });
	}

	return json(await res.json());
}