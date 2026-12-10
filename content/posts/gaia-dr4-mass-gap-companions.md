---
title: A Search for Mass-gap Dark Companions in Gaia DR4 Astrometric Orbits
date: '2026-12-10'
excerpt: A search of Gaia DR4 astrometric orbits identifies three targets for follow-up, with no confirmed dark companion.
categories:
  - astronomy
  - gaia
  - preprint
---

<script>
  import PreprintCitation from '$lib/components/PreprintCitation.svelte';
  import PdfReader from '$lib/components/PdfReader.svelte';

  const pdf = '/preprints/guan-2026-gaia-dr4-mass-gap-companions.pdf';
  const bibtex = `@misc{guan2026gaiamassgap,
  author = {Guan, Yilun},
  title  = {{A Search for Mass-gap Dark Companions in Gaia DR4 Astrometric Orbits}},
  year   = {2026},
  note   = {Preprint},
  url    = {https://guanyilun.github.io/blog/gaia-dr4-mass-gap-companions}
}`;
</script>

<p><a href={pdf}>Open the preprint (PDF)</a></p>

<PdfReader src={pdf} />

<PreprintCitation {bibtex} />
