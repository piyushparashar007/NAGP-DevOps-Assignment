// +page.ts
import { getProductImage } from '$lib/utils';
import type { PageLoad } from './$types';

interface Product {
	id: string;
	name: string;
	price: number;
	description: string;
	category?: string;
	image?: string;
}

export const load: PageLoad = async ({ fetch }) => {
	// Replace this with your real API endpoint
	const res = await fetch('/api/v1/products');
	const rawProducts: Product[] = await res.json();

	const products = await Promise.all(
		rawProducts.map(async (product) => ({
			...product,
			image: await getProductImage(product.name)
		}))
	);

	return { products };
};
