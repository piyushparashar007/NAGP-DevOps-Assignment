<script lang="ts">
	import { onMount } from 'svelte';
	import { getProductImage } from '$lib/utils';

	export let data: { products: any[] };

	let searchTerm = '';
	let selectedCategory = '';

	// local copy so we can update images after mount
	let products = data.products.map((p) => ({
		...p,
		image: '/product-placeholder.png'
	}));

	onMount(async () => {
		products = await Promise.all(
			products.map(async (p) => ({
				...p,
				image: await getProductImage(p.name)
			}))
		);
	});

	$: filteredProducts = products
		.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
		.filter((p) => !selectedCategory || p.category === selectedCategory);
</script>

<div class="space-y-8">
	<div class="flex flex-col sm:flex-row justify-between items-center gap-4">
		<h1 class="text-3xl font-extrabold text-white-900">Our Products</h1>
		<div class="flex gap-4">
			<input
				type="search"
				placeholder="Search products..."
				class="px-4 py-2 border rounded-lg"
				bind:value={searchTerm}
			/>
			<select
				bind:value={selectedCategory}
				class="px-4 py-2 border rounded-lg bg-black text-black-900"
			>
				<option value="">All Categories</option>
				{#each [...new Set(products.map(p => p.category).filter(Boolean))] as category}
					<option value={category}>{category}</option>
				{/each}
			</select>
		</div>
	</div>

	<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
		{#each filteredProducts as product}
			<div class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
				<div class="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-t-xl bg-gray-200">
					<img
						src={product.image}
						alt={product.name}
						class="h-full w-full object-cover object-center"
						on:error={(e) => (e.currentTarget.src = '/product-placeholder.png')}
					/>
				</div>

				<div class="p-4">
					<h3 class="text-lg font-medium text-gray-900">{product.name}</h3>
					<p class="mt-1 text-sm text-gray-500">{product.description}</p>

					<div class="mt-4 flex items-center justify-between">
						<span class="text-lg font-bold text-indigo-600">
							${product.price.toFixed(2)}
						</span>
						<a
							href={`/products/${product.id}`}
							class="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
						>
							View Details
						</a>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>