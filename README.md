# @igor-ganov/feature-web-component

Defines the `<feature-app>` custom element (built with **[Lit](https://lit.dev)**) — a
self-contained feature UI that runs its own client-side router
([`@igor-ganov/subtree-router`](../router-lib)) over a URL subtree the host application
delegates to it. The headless router reports the active route; the Lit element holds it as
reactive `@state()` and renders it with lit-html.

## Usage

The element is **mount-agnostic** — it carries no knowledge of *where* it lives. The host
(the routing authority) supplies the mount path at runtime via the `base` property:

```html
<script type="module">
  import '@igor-ganov/feature-web-component';
</script>

<!-- standalone -->
<feature-app base="/feature"></feature-app>
```

```html
<!-- inside an Angular host: inject the mount path, don't hard-code it -->
<feature-app [base]="FEATURE_BASE"></feature-app>
```

- `base` (string property/attribute) — the absolute path prefix the host has handed over.
  Empty until set. Every path under it is routed internally by the element; navigations
  outside it are left to the host. The element reasons only in base-relative terms, so the
  same package works mounted at `/feature`, `/admin`, or `/`.

The element uses Lit's Shadow DOM rendering, keeping markup semantic and accessible. Its
internal links are plain `<a>` elements — the Navigation API turns their clicks into
same-document transitions automatically, so the host framework never sees them.

## Structure

```
src/
  index.ts            barrel — importing it registers <feature-app>
  feature-app.ts      the LitElement (view layer + router lifecycle)
  styles.ts           component styles (css``)
  routing.ts          route patterns + base-relative href helper (no concrete path)
  model/items.ts      domain data + lookup
  views/              list.ts, item.ts, not-found.ts + render-view.ts (strategy map)
```

## Scripts

- `bun run build` — emit ESM + `.d.ts` to `dist/`
- `bun run dev` — watch-mode build
- `bun run typecheck` — type-check only
