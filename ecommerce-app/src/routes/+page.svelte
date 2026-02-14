<script lang="ts">
	import { getProductImage } from '$lib/utils';
	import { onMount } from 'svelte';

	import HeroSection from '$lib/components/HeroSection.svelte';
	import ProductCard from '$lib/components/ProductCard.svelte';

	interface Product {
		id: string;
		name: string;
		price: number;
		description: string;
		imageUrl: string;
		category?: string;
		image?: string;
	}

	export let data: { products: Product[] };

	let searchQuery = '';
	let showSearch = false;
	let loading = true;
	let currentCategory = 'all';
	let featuredProducts: Product[] = [];

	// Derived data
	$: categories = ['all', ...new Set(data.products.map(p => p.category).filter(Boolean))];
	$: filteredProducts = data.products.filter(
		product =>
			(currentCategory === 'all' || product.category === currentCategory) &&
			product.name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	onMount(async () => {
		featuredProducts = await Promise.all(
			data.products.slice(0, 6).map(async product => ({
				...product,
				image: await getProductImage(product.name),
			}))
		);
		loading = false;
	});

	function handleCategorySelect(event: CustomEvent<string>) {
		currentCategory = event.detail;
	}
</script>

<HeroSection on:toggleSearch={() => (showSearch = !showSearch)} />

<!--  Search Overlay -->
{#if showSearch}
	<div class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
		<div class="w-full max-w-2xl bg-white/5 p-6 rounded-xl shadow-xl relative">
			<input
				type="search"
				bind:value={searchQuery}
				placeholder="Search products..."
				class="w-full px-6 py-4 text-white bg-white/10 border border-white rounded-full placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-500"
			/>
			<button
				class="absolute right-6 top-4 text-white hover:text-red-400 text-2xl"
				on:click={() => (showSearch = false)}
			>
				&times;
			</button>
			{#if searchQuery}
				<div class="mt-6 max-h-96 overflow-y-auto space-y-2">
					{#each filteredProducts as product}
						<a
							href={`/products/${product.id}`}
							class="block bg-white/10 text-white p-4 rounded-lg hover:bg-white/20 transition"
						>
							{product.name} - ${product.price}
						</a>
					{/each}
				</div>
			{/if}
		</div>
	</div>
{/if}

<!-- Featured Products -->
<section class="py-20 bg-white text-gray-800">
	<div class="max-w-7xl mx-auto px-4">
		<h2 class="text-4xl font-bold text-center mb-12">Featured Products</h2>
		{#if loading}
			<div class="flex justify-center items-center h-40">
				<div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
			</div>
		{:else}
			<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
				{#each featuredProducts as product}
					<ProductCard {product} />
				{/each}
			</div>
		{/if}
	</div>
</section>

<!-- Categories -->
<!-- <section class="py-20 bg-gray-100">
	<div class="max-w-7xl mx-auto px-4">
		<h2 class="text-4xl font-bold text-center mb-12 text-gray-800">Shop by Category</h2>
		<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
			{#each categories.filter(c => c !== 'all') as category}
				<CategoryTile {category} on:select={handleCategorySelect} />
			{/each}
		</div>
	</div>
</section> -->
