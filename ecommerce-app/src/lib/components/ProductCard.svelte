<script lang="ts">
	export let product: {
		id: string;
		name: string;
		price: number;
		image?: string;
	};
</script>

<a
	href={`/internal/products/${product.id}`}
	class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
>
	<img
		src={product.image || 'https://via.placeholder.com/300'}
		alt={product.name}
		class="w-full h-48 object-cover"
	/>
	<div class="p-4">
		<h3 class="text-lg font-semibold truncate">{product.name}</h3>
		<p class="text-indigo-600 font-medium">${product.price.toFixed(2)}</p>
	</div>
</a>
