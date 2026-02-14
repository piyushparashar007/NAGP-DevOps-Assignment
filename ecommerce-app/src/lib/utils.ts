const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/300x300?text=Product+Image';

export async function getProductImage(name: string): Promise<string> {
    try {
        // For development, you can use a free image API like Unsplash
        const response = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(name)}&per_page=1`,
            {
                headers: {
                    'Authorization': `Client-ID ${import.meta.env.VITE_UNSPLASH_API_KEY}`
                }
            }
        );

        if (!response.ok) {
            throw new Error('Failed to fetch image');
        }

        const data = await response.json();
        return data.results[0]?.urls?.small || PLACEHOLDER_IMAGE;
    } catch (error) {
        console.error('Error fetching product image:', error);
        return PLACEHOLDER_IMAGE;
    }
}