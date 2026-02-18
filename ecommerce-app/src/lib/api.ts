// src/lib/api.ts

// --------------------
// AUTH
// --------------------
export async function loginUser(
	{ username, password }: { username: string; password: string },
	fetchFn: typeof fetch = fetch
) {
	const res = await fetchFn(`/internal/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ username, password })
	});

	if (!res.ok) {
		const data = await res.json().catch(() => ({}));
		throw new Error(data?.message || 'Login failed');
	}

	return res.json(); // { token, user }
}

// --------------------
// PRODUCTS
// --------------------
export async function getProducts(fetchFn: typeof fetch = fetch) {
	const res = await fetchFn(`/internal/products`);
	if (!res.ok) throw new Error('Failed to fetch products');
	return res.json();
}

export async function getProduct(id: string | number, fetchFn: typeof fetch = fetch) {
	const safeId = Number(id);
	if (!safeId || Number.isNaN(safeId)) throw new Error('Invalid product id');

	const res = await fetchFn(`/internal/products/${safeId}`);
	if (!res.ok) throw new Error('Failed to fetch product');
	return res.json();
}

// --------------------
// CART (localStorage)
// --------------------
export function addToCart(productId: any, quantity: number) {
	const id = Number(productId);

	if (!id || Number.isNaN(id)) {
		console.error('addToCart blocked: invalid productId:', productId);
		return;
	}

	const qty = Math.max(1, Number(quantity || 1));

	let cart: { productId: number; quantity: number }[] = [];

	try {
		const raw = localStorage.getItem('cart');
		const parsed = raw ? JSON.parse(raw) : [];
		cart = Array.isArray(parsed) ? parsed : [];
	} catch {
		cart = [];
	}

	// remove broken items
	cart = cart.filter((i) => i && Number(i.productId) > 0 && Number(i.quantity) > 0);

	const existing = cart.find((item) => Number(item.productId) === id);

	if (existing) existing.quantity += qty;
	else cart.push({ productId: id, quantity: qty });

	localStorage.setItem('cart', JSON.stringify(cart));
}

export function removeFromCart(productId: any) {
	const id = Number(productId);
	if (!id || Number.isNaN(id)) return;

	let cart: any[] = [];
	try {
		cart = JSON.parse(localStorage.getItem('cart') || '[]');
		if (!Array.isArray(cart)) cart = [];
	} catch {
		cart = [];
	}

	cart = cart.filter((item) => Number(item.productId) !== id);
	localStorage.setItem('cart', JSON.stringify(cart));
}

export function clearCart() {
	localStorage.removeItem('cart');
}

/**
 * Loads product details for items stored in localStorage cart
 * by calling internal endpoint which uses PRIVATE API URL.
 */
export async function getCartItems(token: string, fetchFn: typeof fetch = fetch) {
	let cart: any[] = [];

	try {
		cart = JSON.parse(localStorage.getItem('cart') || '[]');
		if (!Array.isArray(cart)) cart = [];
	} catch {
		cart = [];
	}

	// clean cart before sending
	const cleanCart = cart
		.filter((i) => i && Number(i.productId) > 0 && Number(i.quantity) > 0)
		.map((i) => ({
			productId: Number(i.productId),
			quantity: Number(i.quantity)
		}));

	localStorage.setItem('cart', JSON.stringify(cleanCart));

	const res = await fetchFn(`/internal/cart/items`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`
		},
		body: JSON.stringify(cleanCart)
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		throw new Error(text || 'Failed to load cart');
	}

	return res.json();
}

// --------------------
// ORDERS
// --------------------
export async function placeOrder(cart: any[], token: string, fetchFn: typeof fetch = fetch) {
	const cleanItems = (cart || [])
		.filter((i) => i && Number(i.productId) > 0 && Number(i.quantity) > 0)
		.map((i) => ({
			productId: Number(i.productId),
			quantity: Number(i.quantity)
		}));

	const res = await fetchFn(`/internal/orders/users/me`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`
		},
		body: JSON.stringify({ products: cleanItems })
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		throw new Error(text || 'Failed to place order');
	}

	return res.json();
}

// --------------------
// REVIEWS
// --------------------
export async function getProductReviews(
	productId: number,
	token: string,
	fetchFn: typeof fetch = fetch
) {
	const id = Number(productId);
	if (!id || Number.isNaN(id)) throw new Error('Invalid product id for reviews');

	const res = await fetchFn(`/internal/reviews/products/${id}`, {
		headers: {
			Authorization: `Bearer ${token}`
		}
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		throw new Error(text || 'Failed to fetch reviews');
	}

	return res.json();
}

export async function addReview(
	review: { productId: number; orderId: number; reviewText: string; rating: number },
	token: string,
	fetchFn: typeof fetch = fetch
) {
	const res = await fetchFn(`/internal/reviews/users/me`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`
		},
		body: JSON.stringify(review)
	});

	if (!res.ok) {
		const text = await res.text().catch(() => '');
		throw new Error(text || 'Failed to submit review');
	}

	return res.json();
}

export async function getUserReviews(token: string, fetchFn: typeof fetch = fetch) {
	const res = await fetchFn(`/internal/reviews/users/me`, {
		headers: { Authorization: `Bearer ${token}` }
	});

	if (!res.ok) throw new Error('Failed to fetch user reviews');
	return res.json();
}

export async function deleteReviewById(
	reviewId: number,
	token: string,
	fetchFn: typeof fetch = fetch
) {
	const res = await fetchFn(`/internal/reviews/users/me/${reviewId}`, {
		method: 'DELETE',
		headers: { Authorization: `Bearer ${token}` }
	});

	if (!res.ok) throw new Error('Failed to delete review');
	return res.json();
}