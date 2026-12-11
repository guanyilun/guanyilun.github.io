---
title: Quasar optical centroids move along their radio jets as the quasars vary
date: '2026-12-11'
excerpt: Gaia DR4 observations of 5,786 quasars show that their optical centres of light shift toward their radio cores as the quasars brighten.
categories:
  - astronomy
  - gaia
  - preprint
---

<script>
  import PreprintCitation from '$lib/components/PreprintCitation.svelte';
  import PdfReader from '$lib/components/PdfReader.svelte';

  const pdf = '/preprints/guan-2026-quasar-optical-centroids-radio-jets.pdf';
  const bibtex = `@misc{guan2026quasarcentroids,
  author = {Guan, Yilun},
  title  = {{Quasar optical centroids move along their radio jets as the quasars vary}},
  year   = {2026},
  note   = {Preprint},
  url    = {https://guanyilun.github.io/blog/quasar-optical-centroids-radio-jets}
}`;
</script>

<p><a href={pdf}>Open the preprint (PDF)</a></p>

<PdfReader src={pdf} />

<PreprintCitation {bibtex} />
