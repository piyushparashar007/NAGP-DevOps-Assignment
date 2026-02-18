<script lang="ts">
	import { addToCart } from '$lib/api';
	import { getProductImage } from '$lib/utils';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	export let data: { product: any | null };

	let quantity = 1;
	let productImage = '/product-placeholder.png';
	let error = '';

	type Review = {
		id: number;
		userId: number;
		productId: number;
		orderId: number;
		reviewText: string;
		rating: number;
	};

	let reviews: Review[] = [];

	function getAuthToken(): string | null {
		if (typeof localStorage === 'undefined') return null;

		const raw = localStorage.getItem('auth');
		if (!raw) return null;

		try {
			const parsed = JSON.parse(raw);
			return parsed?.token || null;
		} catch {
			return null;
		}
	}

	async function loadReviews(productId: number) {
		const token = getAuthToken();
		if (!token) return;

		const res = await fetch(`/internal/reviews/products/${productId}`, {
			headers: { Authorization: `Bearer ${token}` }
		});

		if (!res.ok) {
			console.log('Reviews fetch failed:', await res.text().catch(() => ''));
			return;
		}

		reviews = await res.json();
	}

	onMount(async () => {
		if (!data?.product) return;

		// Always normalize ID
		data.product.id = Number(data.product.id);

		// Image
		if (data.product?.name) {
			productImage = await getProductImage(data.product.name);
		}

		// Reviews
		if (data.product?.id) {
			await loadReviews(data.product.id);
		}
	});

	function handleAddToCart() {
		if (!data?.product) return;

		const token = getAuthToken();
		if (!token) {
			goto('/login');
			return;
		}

		addToCart(Number(data.product.id), quantity);
		goto('/cart');
	}

	function handleBuyNow() {
		const token = getAuthToken();
		if (!token) {
			goto('/login');
			return;
		}

		alert(`Proceeding to checkout with ${quantity} item(s)`);
	}
</script>

{#if !data?.product}
	<div class="max-w-2xl mx-auto py-16 text-center">
		<h1 class="text-2xl font-bold text-white">Product not found</h1>
		<a href="/products" class="text-red-500 hover:underline mt-4 inline-block">
			Back to products
		</a>
	</div>
{:else}
	<div class="max-w-2xl mx-auto py-8">
		{#if error}
			<div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
				{error}
			</div>
		{/if}

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
			<div class="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
				<img
					src={productImage}
					alt={data.product.name}
					class="h-full w-full object-cover object-center"
					on:error={(e) => (e.currentTarget.src = '/product-placeholder.png')}
				/>
			</div>

			<div>
				<h1 class="text-2xl font-bold text-gray-900">{data.product.name}</h1>
				<p class="mt-2 text-gray-500">{data.product.description}</p>

				<p class="mt-4 text-3xl font-bold text-indigo-600">
					${Number(data.product.price || 0).toFixed(2)}
				</p>

				<div class="mt-6">
					<label for="quantity-input" class="block text-sm font-medium text-gray-700">
						Quantity
					</label>
					<input
						id="quantity-input"
						type="number"
						min="1"
						bind:value={quantity}
						class="mt-1 block w-20 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
					/>
				</div>

				<div class="mt-8 space-y-4">
					<button
						on:click={handleAddToCart}
						class="w-full bg-indigo-600 py-3 px-8 rounded-md text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
					>
						Add to Cart
					</button>

					<button
						on:click={handleBuyNow}
						class="w-full bg-red-600 py-3 px-8 rounded-md text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
					>
						Buy Now
					</button>
				</div>
			</div>
		</div>

		<!-- Reviews -->
		<div class="mt-16 border-t pt-8">
			<h2 class="text-xl font-bold text-gray-900 mb-4">Customer Reviews</h2>

			{#if reviews.length === 0}
				<p class="text-gray-600">No reviews yet for this product.</p>
			{:else}
				{#each reviews as review}
					<div class="mb-6 border-b pb-4 border-gray-200">
						<div class="flex justify-between items-center">
							<h4 class="font-semibold text-gray-800">
								User #{review.userId}
							</h4>
							<div class="text-yellow-400">
								{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
							</div>
						</div>
						<p class="mt-2 text-gray-600">{review.reviewText}</p>
					</div>
				{/each}
			{/if}
		</div>
	</div>
{/if}