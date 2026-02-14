<script lang="ts">
	import { loginUser } from '$lib/api';
	import { auth } from '$lib/stores';
	let username = '', password = '';

	async function login() {
		try {
			const res = await loginUser({ username, password });
			auth.set(res);
			window.location.href = '/products';
		} catch (err) {
			alert((err as Error).message);
		}
	}
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-100">
	<form
		class="bg-white shadow-lg rounded-lg p-8 w-full max-w-md space-y-6"
		on:submit|preventDefault={login}
	>
		<h2 class="text-2xl font-bold text-center text-gray-800 mb-4">Login</h2>
		<div>
			<label class="block text-gray-700 mb-1" for="username">Username</label>
			<input
				id="username"
				type="username"
				class="block w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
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
				class="block w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
				bind:value={password}
				placeholder="Password"
				required
			/>
		</div>
		<button
			class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-200"
			type="submit"
		>
			Login
		</button>
	</form>
</div>
