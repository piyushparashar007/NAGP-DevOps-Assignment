import { getProduct } from '$lib/api';

export async function load({ params, fetch }) {
	try {
		const product = await getProduct(params.id, fetch);
		return { product };
	} catch (e) {
		console.log('Failed to load product:', e);
		return { product: null };
	}
}