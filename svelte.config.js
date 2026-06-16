import adapter from "@sveltejs/adapter-static";
import { mdsvex } from "mdsvex";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex-svelte";
import { visit } from "unist-util-visit";

// Custom plugin to parse ox-hugo {#id} syntax
function rehypeExtractHugoIds() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(node.tagName)) {
        node.children.forEach((child) => {
          if (child.type === 'text') {
            const match = child.value.match(/\s*\{#([^}]+)\}\s*$/);
            if (match) {
              // Set the HTML id attribute to the extracted id
              node.properties.id = match[1];
              // Strip the {#id} string from the visible text
              child.value = child.value.replace(/\s*\{#([^}]+)\}\s*$/, '');
            }
          }
        });
      }
    });
  };
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
  extensions: [".svelte", ".md"],

  kit: {
    adapter: adapter({ strict: false }),
    prerender: { entries: ["/"] },
  },

  preprocess: [
    mdsvex({
      extensions: [".md"],
      remarkPlugins: [
        remarkGfm,   // Tables, strikethrough, etc.
        remarkMath,  // LaTeX math syntax
      ],
      rehypePlugins: [
        rehypeExtractHugoIds,   // 1. Extract {#id} and set the ID
        rehypeSlug,             // 2. Generate fallback IDs for headings
        rehypeAutolinkHeadings, // 3. Add clickable anchor links
        rehypeKatex,  // 4. Render KaTeX math (Svelte-compatible)
      ],
    }),
  ],
};

export default config;
