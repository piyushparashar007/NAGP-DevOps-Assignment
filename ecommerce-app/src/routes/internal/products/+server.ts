import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';

export async function GET({ fetch }) {
	const baseUrl = env.VITE_PRIVATE_API_URL;
	if (!baseUrl) return json({ message: 'VITE_PRIVATE_API_URL missing' }, { status: 500 });

	const res = await fetch(`${baseUrl}/products`);

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		return json({ message: text || 'Failed to fetch products' }, { status: res.status });
	}

	const data = await res.json();
	return json(data);
}