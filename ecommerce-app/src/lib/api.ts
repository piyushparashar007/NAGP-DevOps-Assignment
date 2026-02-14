// src/lib/api.ts

// 🔐 Login
export async function loginUser(
	{ username, password }: { username: string; password: string },
	fetchFn: typeof fetch = fetch
) {
	const response = await fetchFn(`/api/v1/auth/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ username, password }),
		redirect: 'follow'
	});

	if (!response.ok) {
		const errorText = await response.text().catch(() => '');
		throw new Error(`Login failed: ${errorText || response.statusText}`);
	}

	const authHeader =
		response.headers.get('Authorization') || response.headers.get('authorization');
	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		throw new Error('Authorization token not found in response headers.');
	}

	const token = authHeader.replace('Bearer ', '');
	const data = await response.json().catch(() => ({}));

	return {
		token,
		user: data
	};
}

// 📦 Product APIs
export async function getProducts(
	params: Record<string, string | number> = {},
	fetchFn: typeof fetch = fetch
) {
	const queryString = new URLSearchParams(params).toString();
	const res = await fetchFn(`/api/v1/products?${queryString}`);
	if (!res.ok) throw new Error('Failed to fetch products');
	return res.json();
}

export async function getProduct(id: string | number, fetchFn: typeof fetch = fetch) {
	const res = await fetchFn(`/api/v1/products/${id}`);
	if (!res.ok) throw new Error('Failed to fetch product');
	return res.json();
}

// 🛒 Cart - localStorage simulated

export function addToCart(productId: number, quantity: number) {
	const cart = JSON.parse(localStorage.getItem('cart') || '[]');
	const existing = cart.find((item: any) => item.productId === productId);

	if (existing) {
		existing.quantity += quantity;
	} else {
		cart.push({ productId, quantity });
	}

	localStorage.setItem('cart', JSON.stringify(cart));
}

export async function getCartItems(token: string, fetchFn: typeof fetch = fetch) {
	const cart = JSON.parse(localStorage.getItem('cart') || '[]');

	const productDetails = await Promise.all(
		cart.map(async (item: any) => {
			const res = await fetchFn(`/api/v1/products/${item.productId}`, {
				headers: { Authorization: `Bearer ${token}` }
			});
			if (!res.ok) throw new Error('Failed to fetch product');
			const product = await res.json();
			return {
				...product,
				productId: item.productId, // ✅ ensure it's included
				quantity: item.quantity,
				total: product.price * item.quantity
			};
		})
	);

	return productDetails;
}

export function removeFromCart(productId: number) {
	let cart = JSON.parse(localStorage.getItem('cart') || '[]');
	cart = cart.filter((item: any) => item.productId !== productId);
	localStorage.setItem('cart', JSON.stringify(cart));
}

export function clearCart() {
	localStorage.removeItem('cart');
}

// 🧾 Order Placement
export async function placeOrder(cart: any[], token: string, fetchFn: typeof fetch = fetch) {
	// 🛠 Defensive: make sure productId is included
	const validItems = cart
		.filter((item) => item.productId && item.quantity)
		.map(({ productId, quantity }) => ({ productId, quantity }));

	const res = await fetchFn(`/api/v1/orders/users/me`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`
		},
		body: JSON.stringify({ products: validItems })
	});

	if (!res.ok) {
		const errorText = await res.text().catch(() => '');
		throw new Error(`Failed to place order: ${errorText || res.statusText}`);
	}

	return res.json();
}

// ✍️ Reviews

export async function addReview(
	review: { productId: number; orderId: number; reviewText: string; rating: number },
	token: string,
	fetchFn: typeof fetch = fetch
) {
	const res = await fetchFn(`/api/v1/reviews/users/me`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`
		},
		body: JSON.stringify(review)
	});
	if (!res.ok) throw new Error('Failed to submit review');
	return res.json();
}

export async function getProductReviews(
	productId: number,
	token: string,
	fetchFn: typeof fetch = fetch
) {
	const res = await fetchFn(`/api/v1/reviews/products/${productId}`, {
		headers: {
			Authorization: `Bearer ${token}`
		}
	});
	if (!res.ok) throw new Error('Failed to fetch product reviews');
	return res.json();
}

export async function deleteReviewById(
	reviewId: number,
	token: string,
	fetchFn: typeof fetch = fetch
) {
	const res = await fetchFn(`/api/v1/reviews/users/me/${reviewId}`, {
		method: 'DELETE',
		headers: {
			Authorization: `Bearer ${token}`
		}
	});
	if (!res.ok) throw new Error('Failed to delete review');
	return res.json();
}

export async function getUserReviews(token: string, fetchFn: typeof fetch = fetch) {
	const res = await fetchFn(`/api/v1/reviews/users/me`, {
		headers: {
			Authorization: `Bearer ${token}`
		}
	});
	if (!res.ok) throw new Error('Failed to fetch user reviews');
	return res.json();
}
