/** Builds an absolute href from the host-supplied base and a base-relative path. */
export const toHref = (base: string, path = ''): string => {
  const trimmed = path.replace(/^\/+/, '');
  if (trimmed.length === 0) return base === '' ? '/' : base;
  return base === '' || base === '/' ? `/${trimmed}` : `${base}/${trimmed}`;
};
