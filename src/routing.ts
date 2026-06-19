/**
 * Routing inputs for the element. Note there is **no** mention of any concrete
 * mount path (like "/feature") anywhere in this package — the element is
 * mount-agnostic. Patterns are relative to whatever `base` the host supplies,
 * and `toHref` builds links from that runtime `base`.
 */

export const PATTERNS: readonly string[] = ['', 'inbox', 'sent', 'item/:id'];

/** Builds an absolute href from the host-supplied base and a base-relative path. */
export const toHref = (base: string, path = ''): string => {
  const trimmed = path.replace(/^\/+/, '');
  if (trimmed.length === 0) return base === '' ? '/' : base;
  return base === '' || base === '/' ? `/${trimmed}` : `${base}/${trimmed}`;
};
