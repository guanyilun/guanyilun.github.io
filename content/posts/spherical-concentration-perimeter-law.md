---
title: A Perimeter Law for the Plunge Region of Spherical Concentration Operators
date: '2026-12-09'
excerpt: For band-limited functions on the sphere, the boundary length of a mask determines the leading number of modes that are only partly concentrated inside it.
categories:
  - preprint
  - math
---

<script>
  import PreprintCitation from '$lib/components/PreprintCitation.svelte';
  import PdfReader from '$lib/components/PdfReader.svelte';

  const pdf = '/preprints/guan-2026-spherical-concentration-perimeter-law.pdf';
  const bibtex = `@misc{guan2026perimeterlaw,
  author = {Guan, Yilun},
  title  = {{A Perimeter Law for the Plunge Region of Spherical Concentration Operators}},
  year   = {2026},
  note   = {Preprint},
  url    = {https://guanyilun.github.io/blog/spherical-concentration-perimeter-law}
}`;
</script>

Over the past month I’ve been building a multi-agent system for scientific research. To test it, I picked an open problem that was simple to state. If you put a mask on a sphere, how many modes are only partly concentrated inside the mask? A law relating this count to the length of the mask boundary was already known in Euclidean space. I wanted to see whether it also held for different kinds of masks on the sphere.

I also wanted to learn how to formalize proofs in Lean 4 so the agents could submit their arguments to a proof checker. Working out the mathematics and formalizing the main counting theorems took more work than I expected. The result is the rather long preprint below.

<p><a href={pdf}>Open the preprint (PDF)</a> · <a href="https://github.com/guanyilun/SphereLib">Lean 4 formalization</a></p>

<PdfReader src={pdf} />

<PreprintCitation {bibtex} />
