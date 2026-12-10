<script>
  let { bibtex } = $props();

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

<section class="citation" aria-labelledby="citation-heading">
  <div class="citation-heading">
    <h2 id="citation-heading">Suggested citation</h2>
    <button type="button" onclick={copyBibtex}>Copy BibTeX</button>
  </div>
  <p class="copy-status" role="status">{copyStatus}</p>
  <pre><code>{bibtex}</code></pre>
</section>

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
