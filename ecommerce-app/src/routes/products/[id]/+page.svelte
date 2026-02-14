<script lang="ts">
	import { addToCart, getProductReviews } from '$lib/api';
	import { getProductImage } from '$lib/utils';
	import { onMount } from 'svelte';

	export let data;
	let quantity = 1;
	let productImage = 'https://via.placeholder.com/300';
	let error = '';
	let reviews: Array<{ username: string; rating: number; reviewText: string }> = [];

	function getAuthToken(): string | null {
		const auth = localStorage.getItem('auth');
		if (!auth) return null;

		try {
			const parsed = JSON.parse(auth);
			return parsed.token || null;
		} catch (err) {
			console.error('Failed to parse auth token:', err);
			return null;
		}
	}

	onMount(async () => {
		if (data.product?.name) {
			productImage = await getProductImage(data.product.name);
		}

		try {
			const token = getAuthToken();
			if (token) {
				const res = await getProductReviews(data.product.id, token);
				reviews = res;
			}
		} catch (err) {
			console.error('Failed to fetch reviews:', err);
		}
	});

	async function handleAddToCart() {
		try {
			const token = getAuthToken();
			if (!token) {
				window.location.href = '/login';
				return;
			}

			await addToCart(data.product.id, quantity, token);
			window.location.href = '/cart';
		} catch (err) {
			error = (err as Error).message;
		}
	}

	function handleBuyNow() {
		const token = getAuthToken();
		if (!token) {
			window.location.href = '/login';
			return;
		}

		alert(`Proceeding to checkout with ${quantity} item(s)`);
		// Optional redirect to checkout
		// window.location.href = `/checkout?productId=${data.product.id}&qty=${quantity}`;
	}
</script>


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
			/>
		</div>

		<div>
			<h1 class="text-2xl font-bold text-gray-900">{data.product.name}</h1>
			<p class="mt-2 text-gray-500">{data.product.description}</p>
			<p class="mt-4 text-3xl font-bold text-indigo-600">${data.product.price.toFixed(2)}</p>

			<div class="mt-6">
				<label class="block text-sm font-medium text-gray-700">Quantity</label>
				<input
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

	<!-- 📝 Customer Reviews -->
	<div class="mt-16 border-t pt-8">
		<h2 class="text-xl font-bold text-gray-900 mb-4">Customer Reviews</h2>

		{#if reviews.length === 0}
			<p class="text-gray-600">No reviews yet for this product.</p>
		{:else}
			{#each reviews as review}
				<div class="mb-6 border-b pb-4 border-gray-200">
					<div class="flex justify-between items-center">
						<h4 class="font-semibold text-gray-800">{review.username}</h4>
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
