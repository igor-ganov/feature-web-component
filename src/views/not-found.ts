import { html } from 'lit';
import type { TemplateResult } from 'lit';
import { toHref } from '../routing';

export const notFoundView = (base: string): TemplateResult => html`
  <h2>Not found in this feature</h2>
  <p>No internal route matched the current path.</p>
  <a href=${toHref(base)}>Go to feature home</a>
`;
