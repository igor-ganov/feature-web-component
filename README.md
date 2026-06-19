# @igor-ganov/feature-web-component

Defines the `<feature-app>` custom element — a self-contained feature UI that runs its own
client-side router ([`@igor-ganov/subtree-router`](../router-lib)) over a URL subtree the
host application delegates to it.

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

The element uses Shadow DOM for style encapsulation and builds its DOM imperatively (no
`innerHTML`), keeping markup semantic and accessible. Its internal links are plain `<a>`
elements — the Navigation API turns their clicks into same-document transitions
automatically, so the host framework never sees them.

## Scripts

- `bun run build` — emit ESM + `.d.ts` to `dist/`
- `bun run dev` — watch-mode build
- `bun run typecheck` — type-check only
