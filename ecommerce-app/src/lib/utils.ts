const PLACEHOLDER_IMAGE = '/product-placeholder.png';

export async function getProductImage(name: string): Promise<string> {
    try {
        const res = await fetch(`/internal/product-image?name=${encodeURIComponent(name)}`);
        if (!res.ok) return PLACEHOLDER_IMAGE;

        const data = await res.json();
        return data.image || PLACEHOLDER_IMAGE;
    } catch {
        return PLACEHOLDER_IMAGE;
    }
}