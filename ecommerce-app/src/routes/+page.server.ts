import { getProducts } from '$lib/api';

export async function load({ fetch }) {
	const products = await getProducts(fetch);
	return { products };
}