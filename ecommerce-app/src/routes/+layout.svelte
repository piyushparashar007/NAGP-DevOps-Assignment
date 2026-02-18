<script lang="ts">
	import { auth } from '$lib/stores';
	import { goto } from '$app/navigation';
	import '../app.css';

	function logout() {
		auth.set(null);
		localStorage.removeItem('auth'); // 🔥 clears token too
		goto('/login'); // redirect after logout
	}
</script>

<div class="min-h-screen flex flex-col bg-black text-white font-sans">
	<!-- 🧭 Navigation -->
	<header class="bg-black shadow-md sticky top-0 z-50 border-b border-gray-800">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between items-center h-16">
				<!-- Logo -->
				<a href="/" class="flex items-center gap-2 text-2xl font-bold text-red-600">
					EcommerceApp
				</a>

				<!-- Nav Links -->
				<nav class="hidden md:flex items-center space-x-6 text-gray-300">
					<a href="/products" class="hover:text-white transition">Products</a>
				</nav>

				<!-- Right Side -->
				<div class="flex items-center space-x-4">
					{#if $auth}
						<a href="/cart" class="relative text-white hover:text-red-600 text-xl transition">
							🛒
						</a>
					{:else}
						<a href="/login" class="relative text-white hover:text-red-600 text-xl transition">
							🛒
						</a>
					{/if}

					{#if $auth}
						<button
							class="text-sm text-gray-300 hover:text-red-500 transition"
							on:click={logout}
						>
							Logout
						</button>
					{:else}
						<a
							href="/login"
							class="text-sm px-4 py-1.5 border border-red-600 rounded-md text-red-600 hover:bg-red-600 hover:text-white transition"
						>
							Login
						</a>
					{/if}
				</div>
			</div>
		</div>
	</header>

	<!-- 🧱 Main -->
	<main class="flex-1 py-10">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<slot />
		</div>
	</main>

	<!-- 📦 Footer -->
	<footer class="bg-black border-t border-gray-800">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
			<div class="grid grid-cols-1 sm:grid-cols-3 gap-8 text-gray-400">
				<div>
					<h3 class="text-lg font-semibold text-white">Explore</h3>
					<ul class="mt-4 space-y-2 text-sm">
						<li>
							<a href="/products" class="hover:text-red-500 transition">All Products</a>
						</li>
					</ul>
				</div>

				<div>
					<h3 class="text-lg font-semibold text-white">Company</h3>
					<ul class="mt-4 space-y-2 text-sm">
						<li><a href="/about" class="hover:text-red-500 transition">About Us</a></li>
					</ul>
				</div>

				<div>
					<h3 class="text-lg font-semibold text-white">Legal</h3>
					<ul class="mt-4 space-y-2 text-sm">
						<li>
							<a href="/privacy" class="hover:text-red-500 transition">Privacy Policy</a>
						</li>
					</ul>
				</div>
			</div>

			<div class="mt-8 border-t border-gray-700 pt-6 text-sm text-gray-500 text-center">
				© {new Date().getFullYear()} StreamX. All rights reserved.
			</div>
		</div>
	</footer>
</div>