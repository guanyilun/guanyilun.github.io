---
title: A Perimeter Law for the Plunge Region of Spherical Concentration Operators
date: '2026-12-09'
excerpt: For band-limited functions on the sphere, the boundary length of a mask determines the leading number of modes that are only partly concentrated inside it.
categories:
  - preprint
  - math
---

<script>
  import PdfReader from '$lib/components/PdfReader.svelte';

  const pdf = '/preprints/guan-2026-spherical-concentration-perimeter-law.pdf';
  const bibtex = `@misc{guan2026perimeterlaw,
  author = {Guan, Yilun},
  title  = {{A Perimeter Law for the Plunge Region of Spherical Concentration Operators}},
  year   = {2026},
  note   = {Preprint},
  url    = {https://guanyilun.github.io/blog/spherical-concentration-perimeter-law}
}`;

  let copyStatus = $state('');

  async function copyBibtex() {
    try {
      await navigator.clipboard.writeText(bibtex);
      copyStatus = 'Copied';
    } catch {
      copyStatus = 'Select the BibTeX below to copy it.';
    }
  }
</script>

<style>
  .citation {
    margin-top: 2rem;
  }

  .citation-heading {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .citation-heading h2 {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 0.75rem;
    margin: 0;
    color: var(--home-muted);
    font: 600 0.75rem/1.4 var(--home-sans);
    letter-spacing: 0.09em;
    text-transform: uppercase;
  }

  .citation-heading h2::after {
    content: '';
    flex: 1;
    border-top: 1px solid var(--home-rule);
  }

  .citation-heading button {
    flex: none;
    margin: 0;
    padding: 0.3rem 0;
    border: 0;
    background: transparent;
    color: var(--home-muted);
    font: 500 0.8rem/1.4 var(--home-sans);
    cursor: pointer;
    text-decoration: underline;
    text-decoration-color: #9a8062;
    text-underline-offset: 0.15em;
  }

  .citation-heading button:hover {
    color: inherit;
  }

  .copy-status {
    margin: 0.5rem 0 0;
    color: var(--home-muted);
    font: 0.8rem/1.4 var(--home-sans);
  }

  .copy-status:empty {
    margin: 0;
  }

  .citation pre {
    margin: 0.75rem 0 0;
    padding: 0;
    background: transparent;
    color: inherit;
  }

  .citation code {
    color: inherit;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
</style>

Over the past month I’ve been building a multi-agent system for scientific research. To test it, I picked an open problem that was simple to state. If you put a mask on a sphere, how many modes are only partly concentrated inside the mask? A law relating this count to the length of the mask boundary was already known in Euclidean space. I wanted to see whether it also held for different kinds of masks on the sphere.

I also wanted to learn how to formalize proofs in Lean 4 so the agents could submit their arguments to a proof checker. Working out the mathematics and formalizing the main counting theorems took more work than I expected. The result is the rather long preprint below.

<p><a href={pdf}>Open the preprint (PDF)</a> · <a href="https://github.com/guanyilun/SphereLib">Lean 4 formalization</a></p>

<PdfReader src={pdf} />

<section class="citation" aria-labelledby="citation-heading">
  <div class="citation-heading">
    <h2 id="citation-heading">Suggested citation</h2>
    <button type="button" onclick={copyBibtex}>Copy BibTeX</button>
  </div>
  <p class="copy-status" role="status">{copyStatus}</p>
  <pre><code>{bibtex}</code></pre>
</section>
