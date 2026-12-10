<!-- This file renders each individual blog post for reading. Be sure to update the svelte:head below -->
<script>
	import PostTags from '$lib/components/PostTags.svelte';

	let { data } = $props();

	let { title, excerpt, date, updated, coverImage, coverWidth, coverHeight, categories } =
		$derived(data.meta);
	let PostContent = $derived(data.PostContent);
</script>

<svelte:head>
	<!-- Be sure to add your image files and un-comment the lines below -->
	<title>{title}</title>
	<meta data-key="description" name="description" content={excerpt} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={title} />
	<meta name="twitter:title" content={title} />
	<meta property="og:description" content={excerpt} />
	<meta name="twitter:description" content={excerpt} />
	<!-- <meta property="og:image" content="https://yourdomain.com/image_path" /> -->
	<meta property="og:image:width" content={coverWidth} />
	<meta property="og:image:height" content={coverHeight} />
	<!-- <meta name="twitter:image" content="https://yourdomain.com/image_path" /> -->
</svelte:head>

<article class="post">
	<div class="post-heading">
		<h1>{title}</h1>
		{#if date || updated}
			<p class="meta">
				{#if date}<time datetime={date}>{date}</time>{/if}
				{#if updated && updated !== date}
					{#if date}<span aria-hidden="true"> · </span>{/if}
					Updated <time datetime={updated}>{updated}</time>
				{/if}
			</p>
		{/if}
		{#if categories?.length}
			<div class="post-tags"><PostTags {categories} /></div>
		{/if}
	</div>

	{#if coverImage}
		<img class="cover-image" src={coverImage} alt="" width={coverWidth} height={coverHeight} />
	{/if}

	<PostContent />
</article>

<style>
	.post-tags {
		margin-top: 0.7rem;
	}
</style>
