# @igor-ganov/feature-web-component

Defines the `<feature-app>` custom element (built with **[Lit](https://lit.dev)**) — a
self-contained feature UI that runs its own client-side router
([`@igor-ganov/subtree-router`](../router-lib)) over a URL subtree the host application
delegates to it. The headless router reports the active route; the Lit element holds it as
reactive `@state()` and renders it with lit-html.

## Usage

```html
<script type="module">
  import '@igor-ganov/feature-web-component';
</script>

<feature-app base="/feature"></feature-app>
```

- `base` (attribute) — the absolute path prefix the host has handed over (default `/feature`).
  Every path under it is routed internally by the element; navigations outside it are left
  to the host.

The element uses Lit's Shadow DOM rendering, keeping markup semantic and accessible. Its
internal links are plain `<a>` elements — the Navigation API turns their clicks into
same-document transitions automatically, so the host framework never sees them.

## Scripts

- `bun run build` — emit ESM + `.d.ts` to `dist/`
- `bun run dev` — watch-mode build
- `bun run typecheck` — type-check only
