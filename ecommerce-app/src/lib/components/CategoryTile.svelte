<!-- <script lang="ts">
	// import { createEventDispatcher } from 'svelte';
    let select = $props();
	let category = $state(5);
	//const dispatch = createEventDispatcher();

	const handleClick = () => {
		//dispatch('select', category);
        select(category);
    };
</script>

<button
	class="group relative h-64 w-full overflow-hidden rounded-xl shadow-lg transform transition duration-300 hover:scale-105"
	onclick={handleClick}
>
	<img
		src={`/images/categories/${category}.jpg`}
		alt={category}
		class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
		onerror={(e) => (e.target.src = 'https://via.placeholder.com/400x300')}
	/>
	<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
		<div class="h-full flex items-center justify-center">
			<h3 class="text-2xl font-bold text-white uppercase tracking-wide drop-shadow">
				{category}
			</h3>
		</div>
	</div>
</button> -->
