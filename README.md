# @igor-ganov/feature-web-component

Defines the `<feature-app>` custom element (built with **[Lit](https://lit.dev)**) — the
**application root** of a self-contained feature that runs its own client-side router
([`@igor-ganov/subtree-router`](../router-lib)) over a URL subtree the host delegates to it.

The root element holds no page logic: it just owns the outlet and initialises the router.
Routes live in a single file ([`routes.ts`](src/routes.ts)) as `path + lambda that creates a
component`; each page is its own Lit element in `views/`. Route parameters flow into a page
via property bindings on the lambda.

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

Page links are plain `<a>` elements — the Navigation API turns their clicks into
same-document transitions automatically, so the host framework never sees them.

## Structure

```
src/
  index.ts                  barrel — importing it registers <feature-app>
  feature-app.ts            root element: owns the outlet, initialises the router (no page logic)
  app.ts                    app-root composition: routes + Lit commit adapter -> router
  routes.ts                 THE routes file: pattern + lambda creating a component
  href.ts                   base-relative href helper (no concrete path)
  styles.ts                 root shell styles
  model/items.ts            domain data + lookup
  views/
    feature-list.ts         <feature-list>  — index page (own Lit element)
    feature-item.ts         <feature-item>  — detail page (@property itemId)
    feature-not-found.ts    <feature-not-found> — fallback page
```

To add a route: create a page component in `views/`, then add one `{ pattern, render }` entry
to `routes.ts`. Nothing else changes.

## Scripts

- `bun run build` — emit ESM + `.d.ts` to `dist/`
- `bun run dev` — watch-mode build
- `bun run typecheck` — type-check only
