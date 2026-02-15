import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';

export async function DELETE({ params, fetch, request }) {
	const baseUrl = env.VITE_PRIVATE_API_URL;
	if (!baseUrl) return json({ message: 'VITE_PRIVATE_API_URL missing' }, { status: 500 });

	const authHeader = request.headers.get('authorization');
	if (!authHeader) return json({ message: 'Missing Authorization header' }, { status: 401 });

	const res = await fetch(`${baseUrl}/reviews/users/me/${params.reviewId}`, {
		method: 'DELETE',
		headers: { Authorization: authHeader }
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		return json({ message: text || 'Failed to delete review' }, { status: res.status });
	}

	const data = await res.json().catch(() => ({}));
	return json(data);
}