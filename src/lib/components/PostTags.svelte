<script>
	let { categories = [] } = $props();
</script>

{#if categories?.length}
	<ul class="tags" aria-label="Post tags">
		{#each categories as category}
			<li><a href="/blog/category/{category}/">{category}</a></li>
		{/each}
	</ul>
{/if}

<style>
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		list-style: none;
		font: 500 0.8rem/1.4 var(--home-sans);
	}

	.tags li {
		margin: 0;
	}

	.tags a {
		display: block;
		padding: 0.18rem 0.65rem;
		border: 1px solid var(--home-rule);
		border-radius: 999px;
		background: #f0eae0;
		text-decoration: none;
	}

	.tags a:hover {
		border-color: #9a8062;
	}
</style>
