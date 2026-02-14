<script lang="ts">
	export let orderId: string;
</script>

<h1 class="text-green-600 text-xl font-bold">Order Success!</h1>
{#if orderId}
	<p>Order ID: {orderId}</p>
{:else}
	<p class="text-gray-500">No order ID provided.</p>
{/if}

