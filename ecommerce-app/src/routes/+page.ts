import { getProducts } from '$lib/api';
import { getProductImage } from '$lib/utils';

export async function load({ fetch }) {
    const products = await getProducts({}, fetch);
    
    // Pre-fetch images for all products
    const productsWithImages = await Promise.all(
        products.map(async (product) => ({
            ...product,
            imageUrl: await getProductImage(product.name)
        }))
    );

    return { products: productsWithImages };
}