<script lang="ts">
	import { loginUser } from '$lib/api';
	import { auth } from '$lib/stores';
	import { goto } from '$app/navigation';

	let username = '';
	let password = '';
	let loading = false;
	let error = '';

	async function login() {
		error = '';
		loading = true;

		try {
			const res = await loginUser({ username, password });

			auth.set(res);
			localStorage.setItem('auth', JSON.stringify(res));

			goto('/products');
		} catch (err) {
			error = (err as Error).message;
		} finally {
			loading = false;
		}
	}
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
	<form
		class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md space-y-6"
		on:submit|preventDefault={login}
	>
		<h2 class="text-2xl font-bold text-center text-gray-800 mb-4">Login</h2>

		{#if error}
			<div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
				{error}
			</div>
		{/if}

		<div>
			<label class="block text-gray-700 mb-1" for="username">Username</label>
			<input
				id="username"
				type="text"
				class="block w-full px-4 py-2 border border-gray-300 rounded text-gray-900 bg-white
				       focus:outline-none focus:ring-2 focus:ring-blue-400"
				bind:value={username}
				placeholder="Username"
				required
			/>
		</div>

		<div>
			<label class="block text-gray-700 mb-1" for="password">Password</label>
			<input
				id="password"
				type="password"
				class="block w-full px-4 py-2 border border-gray-300 rounded text-gray-900 bg-white
				       focus:outline-none focus:ring-2 focus:ring-blue-400"
				bind:value={password}
				placeholder="Password"
				required
			/>
		</div>

		<button
			class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-200 disabled:opacity-60"
			type="submit"
			disabled={loading}
		>
			{#if loading}
				Logging in...
			{:else}
				Login
			{/if}
		</button>
	</form>
</div>