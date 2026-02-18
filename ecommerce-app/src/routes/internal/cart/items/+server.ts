import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';

export async function POST({ request, fetch }) {
	const baseUrl = env.VITE_PRIVATE_API_URL;
	if (!baseUrl) return json({ message: 'VITE_PRIVATE_API_URL missing' }, { status: 500 });

	const authHeader = request.headers.get('authorization') || '';

	const items = await request.json().catch(() => null);

	if (!Array.isArray(items)) {
		return json({ message: 'Invalid cart payload' }, { status: 400 });
	}

	// Clean bad items so we never call /products/undefined
	const cleanItems = items
		.filter((i) => i && Number(i.productId) > 0 && Number(i.quantity) > 0)
		.map((i) => ({
			productId: Number(i.productId),
			quantity: Number(i.quantity)
		}));

	if (cleanItems.length === 0) return json([]);

	try {
		const productDetails = await Promise.all(
			cleanItems.map(async (item) => {
				const res = await fetch(`${baseUrl}/products/${item.productId}`, {
					headers: authHeader ? { Authorization: authHeader } : {}
				});

				if (!res.ok) {
					const text = await res.text().catch(() => '');
					throw new Error(
						`Failed to fetch product ${item.productId}: ${text || res.statusText}`
					);
				}

				const product = await res.json();

				return {
					...product,
					productId: item.productId,
					quantity: item.quantity,
					total: Number(product.price || 0) * item.quantity
				};
			})
		);

		return json(productDetails);
	} catch (err) {
		console.error('Cart fetch error:', err);
		return json({ message: 'Failed to load cart' }, { status: 500 });
	}
}