import { env } from '$env/dynamic/private';
import { json } from '@sveltejs/kit';

const PLACEHOLDER_IMAGE = '/product-placeholder.png';

// ---- Cache settings ----
const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const MAX_ENTRIES = 500;

// cache: name -> { image, expiresAt }
const cache = new Map<string, { image: string; expiresAt: number }>();

// in-flight dedupe: name -> Promise<string>
const inflight = new Map<string, Promise<string>>();

function normalizeKey(name: string) {
	return name.trim().toLowerCase();
}

function cleanupCache() {
	// remove expired
	const now = Date.now();
	for (const [k, v] of cache.entries()) {
		if (v.expiresAt <= now) cache.delete(k);
	}

	// enforce max entries (simple FIFO)
	while (cache.size > MAX_ENTRIES) {
		const firstKey = cache.keys().next().value;
		if (!firstKey) break;
		cache.delete(firstKey);
	}
}

async function fetchUnsplashImage(name: string, key: string): Promise<string> {
	const unsplashUrl = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
		name
	)}&per_page=1`;

	const res = await fetch(unsplashUrl, {
		headers: { Authorization: `Client-ID ${key}` }
	});

	if (!res.ok) return PLACEHOLDER_IMAGE;

	const data = await res.json();
	return data.results?.[0]?.urls?.small || PLACEHOLDER_IMAGE;
}

export async function GET({ url }) {
	const name = url.searchParams.get('name');
	if (!name) return json({ image: PLACEHOLDER_IMAGE, reason: 'missing_name' });

	const key = env.VITE_UNSPLASH_API_KEY;
	if (!key) return json({ image: PLACEHOLDER_IMAGE, reason: 'missing_key' });

	const cacheKey = normalizeKey(name);
	const now = Date.now();

	// cleanup occasionally (cheap)
	if (Math.random() < 0.05) cleanupCache();

	// 1) Serve from cache
	const cached = cache.get(cacheKey);
	if (cached && cached.expiresAt > now) {
		return json({ image: cached.image, reason: 'cache' });
	}

	// 2) If already fetching same name, await it
	const existingPromise = inflight.get(cacheKey);
	if (existingPromise) {
		const image = await existingPromise;
		return json({ image, reason: 'inflight' });
	}

	// 3) Fetch + store in cache
	const promise = (async () => {
		try {
			const image = await fetchUnsplashImage(name, key);

			cache.set(cacheKey, {
				image,
				expiresAt: Date.now() + TTL_MS
			});

			return image;
		} catch (e) {
			console.log('Unsplash error:', e);
			return PLACEHOLDER_IMAGE;
		} finally {
			inflight.delete(cacheKey);
		}
	})();

	inflight.set(cacheKey, promise);

	const image = await promise;
	return json({ image, reason: image === PLACEHOLDER_IMAGE ? 'fallback' : 'ok' });
}