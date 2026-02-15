import { getProducts } from '$lib/api';

export async function load({ fetch }) {
	try {
		const products = await getProducts(fetch);
		return { products };
	} catch (e) {
		console.log('Failed to load products:', e);
		return { products: [] };
	}
}