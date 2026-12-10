<script>
	let { src } = $props();
	let pdf = $state.raw(null);
	let pageRatio = $state(1);
	let reader = $state();
	let width = $state(0);
	let failed = $state(false);

	$effect(() => {
		const url = src;
		let active = true;
		let loading;

		async function load() {
			try {
				const [{ getDocument, GlobalWorkerOptions }, { default: workerUrl }] = await Promise.all([
					import('pdfjs-dist'),
					import('pdfjs-dist/build/pdf.worker.min.mjs?url')
				]);
				if (!active) return;
				GlobalWorkerOptions.workerSrc = workerUrl;
				loading = getDocument(url);
				const manuscript = await loading.promise;
				const firstPage = await manuscript.getPage(1);
				const viewport = firstPage.getViewport({ scale: 1 });
				if (!active) return;
				pageRatio = viewport.width / viewport.height;
				pdf = manuscript;
			} catch {
				if (active) failed = true;
			}
		}

		load();
		return () => {
			active = false;
			void loading?.destroy();
		};
	});

	$effect(() => {
		if (!pdf || !reader || width === 0) return;
		const manuscript = pdf;
		const availableWidth = width;
		const background = getComputedStyle(reader).backgroundColor;
		const pending = new Map();

		// Only keep canvases near the viewport at full resolution.
		function release(canvas) {
			pending.get(canvas)?.cancel?.();
			pending.delete(canvas);
			canvas.width = 0;
			canvas.height = 0;
		}

		async function render(canvas) {
			const request = {};
			pending.set(canvas, request);

			try {
				const page = await manuscript.getPage(Number(canvas.dataset.page));
				if (pending.get(canvas) !== request) return;
				const size = page.getViewport({ scale: 1 });
				const scale = availableWidth / size.width;
				const viewport = page.getViewport({ scale: scale * Math.min(devicePixelRatio, 2) });
				canvas.style.aspectRatio = `${size.width} / ${size.height}`;
				canvas.width = Math.ceil(viewport.width);
				canvas.height = Math.ceil(viewport.height);
				const task = page.render({ canvas, viewport, background });
				request.cancel = () => task.cancel();
				await task.promise;
			} catch {
				if (pending.get(canvas) === request) failed = true;
			}
		}

		const observer = new IntersectionObserver((entries) => {
			for (const { target, isIntersecting } of entries) {
				if (isIntersecting) {
					if (!pending.has(target)) render(target);
				} else {
					release(target);
				}
			}
		}, { root: reader, rootMargin: '350px 0px' });

		reader.querySelectorAll('canvas').forEach((canvas) => observer.observe(canvas));
		return () => {
			observer.disconnect();
			observer.takeRecords();
			for (const canvas of pending.keys()) release(canvas);
		};
	});
</script>

{#if failed}
	<p role="status">The inline reader could not load the PDF. <a href={src}>Open the original PDF</a>.</p>
{:else if pdf}
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (The scroll region needs keyboard focus.) -->
	<div
		class="reader"
		role="region"
		aria-label="Scrollable PDF manuscript"
		tabindex="0"
		bind:this={reader}
		style:--page-ratio={pageRatio}
	>
		<div bind:clientWidth={width}>
			{#each { length: pdf.numPages } as _, index}
				<canvas data-page={index + 1} width="0" height="0" aria-label={`PDF page ${index + 1}`}></canvas>
			{/each}
		</div>
	</div>
{:else}
	<p role="status">Loading the PDF…</p>
{/if}

<style>
	.reader {
		max-height: 80svh;
		overflow: auto;
		scrollbar-gutter: stable;
		margin-top: 0.75rem;
		border-block: 1px solid var(--home-rule);
		background: var(--reading-paper);
	}

	@media (min-width: 54rem) {
		.reader {
			--reader-width: min(72rem, calc(100dvw - 2 * var(--reading-gutter)));
			width: var(--reader-width);
			max-width: none;
			margin-inline: calc((100% - var(--reader-width)) / 2);
		}
	}

	canvas {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: var(--page-ratio);
	}
</style>
