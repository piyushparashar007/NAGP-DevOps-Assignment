<script lang="ts">
	import { getCartItems, placeOrder, removeFromCart } from '$lib/api';
	import { auth } from '$lib/stores';
	import { get } from 'svelte/store';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	let localCart: any[] = [];
	let loading = false;
	let error = '';

	async function loadCart() {
		error = '';
		const token = get(auth)?.token;

		if (!token) {
			localCart = [];
			return;
		}

		try {
			localCart = await getCartItems(token);
		} catch (e) {
			error = (e as Error).message || 'Failed to load cart';
		}
	}

	async function handleRemove(productId: number) {
		removeFromCart(productId);
		await loadCart();
	}

	async function order() {
		const token = get(auth)?.token;

		if (!token) {
			goto('/login');
			return;
		}

		try {
			loading = true;

			const res = await placeOrder(localCart, token);

			localStorage.setItem('cart', '[]');
			localCart = [];

			if (res?.id) goto(`/order/success?orderId=${res.id}`);
			else goto('/order/error');
		} catch {
			goto('/order/error');
		} finally {
			loading = false;
		}
	}

	onMount(loadCart);

	$: subtotal = localCart.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0);
</script>

<div class="max-w-2xl mx-auto py-8">
	<h1 class="text-2xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

	{#if error}
		<p class="text-red-600">{error}</p>
	{:else if localCart.length === 0}
		<div class="text-center py-12">
			<p class="text-gray-500">Your cart is empty</p>
			<a href="/products" class="text-indigo-600 hover:text-indigo-500 mt-4 inline-block">
				Continue Shopping
			</a>
		</div>
	{:else}
		<div class="space-y-4">
			{#each localCart as item}
				<div class="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
					<div class="flex items-center space-x-4">
						<img
							src={item.image || '/product-placeholder.png'}
							alt={item.name}
							class="w-16 h-16 object-cover rounded"
							on:error={(e) => (e.currentTarget.src = '/product-placeholder.png')}
						/>
						<div>
							<h3 class="text-lg font-medium text-gray-900">{item.name}</h3>
							<p class="text-sm text-gray-500">
								${Number(item.price || 0).toFixed(2)} × {item.quantity}
							</p>
						</div>
					</div>

					<div class="flex items-center space-x-4">
						<div class="text-lg font-medium text-gray-900">
							${(Number(item.price || 0) * item.quantity).toFixed(2)}
						</div>
						<button
							class="text-sm text-red-500 hover:underline"
							on:click={() => handleRemove(item.productId)}
						>
							Remove
						</button>
					</div>
				</div>
			{/each}

			<div class="border-t border-gray-200 pt-4 mt-8">
				<div class="flex justify-between text-lg font-medium">
					<span>Subtotal</span>
					<span>${subtotal.toFixed(2)}</span>
				</div>

				<button
					class="w-full mt-4 bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
					on:click={order}
					disabled={loading}
				>
					{#if loading}
						Placing Order...
					{:else}
						Checkout
					{/if}
				</button>
			</div>
		</div>
	{/if}
</div>