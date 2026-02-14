<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	const dispatch = createEventDispatcher();

	function toggleSearch() {
		dispatch('toggleSearch');
	}
</script>

<section class="relative h-screen">
	<video autoplay loop muted playsinline class="absolute inset-0 w-full h-full object-cover">
		<source src="https://plus.unsplash.com/premium_photo-1683141052679-942eb9e77760?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" type="video/mp4" />
	</video>
	<div class="absolute inset-0 bg-black/60 flex items-center justify-center">
		<div class="text-center text-white px-6">
			<h1 class="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Discover Your Style</h1>
			<p class="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
				Explore our curated collection of premium products
			</p>
			<div class="flex flex-col sm:flex-row gap-4 justify-center">
				<a
					href="/products"
					class="bg-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-indigo-700 transition"
				>
					Shop Now
				</a>
				<button
					class="border border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition"
					on:click={toggleSearch}
				>
					Quick Search
				</button>
			</div>
		</div>
	</div>
</section>
