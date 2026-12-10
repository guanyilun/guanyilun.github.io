<script>
	import PostTags from '$lib/components/PostTags.svelte';

	let { posts = [] } = $props();

	function formatDate(dateString) {
		return new Date(dateString).toLocaleDateString('en-US', {
			timeZone: 'UTC',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>


<ul class="posts-list">
	{#each posts as post}
		<li>
			<article>
				<h2><a href="/blog/{post.slug}">{post.title}</a></h2>
				<div class="post-meta">
					<time datetime={post.date}>{formatDate(post.date)}</time>
					<PostTags categories={post.categories} />
				</div>
				{#if post.excerpt}<p>{post.excerpt}</p>{/if}
			</article>
		</li>
	{/each}
</ul>

<style>
	.posts-list {
		margin: 0;
	}

	.posts-list > li {
		margin: 0;
		padding: 1.3rem 0;
	}

	.posts-list > li:first-child {
		padding-top: 0;
	}

	.posts-list > li + li {
		border-top: 1px solid var(--home-rule);
	}

	h2 {
		font-size: clamp(1.4rem, 1.2rem + 0.55vw, 1.65rem);
		line-height: 1.2;
		text-wrap: wrap;
		overflow-wrap: anywhere;
		margin: 0 0 0.55rem;
	}

	h2 a {
		display: inline;
		text-decoration: none;
	}

	h2 a:hover,
	h2 a:focus-visible {
		text-decoration: underline;
	}

	.post-meta {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.35rem 0.8rem;
		font: 0.85rem/1.4 var(--home-sans);
		color: var(--home-muted);
	}

	p {
		max-width: 70ch;
		margin: 0.6rem 0 0;
		font-size: 1.08rem;
		line-height: 1.55;
	}
</style>
