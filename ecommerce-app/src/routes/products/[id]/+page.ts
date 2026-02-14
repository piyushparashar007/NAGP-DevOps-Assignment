import { getProduct } from '$lib/api';

export async function load({ params, fetch }) {
    const product = await getProduct(params.id, fetch);
    return { product };
}