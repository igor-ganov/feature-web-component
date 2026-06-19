import { html } from 'lit';
import type { TemplateResult } from 'lit';
import type { RouteParams } from '@igor-ganov/subtree-router';
import { findItem } from '../model/items';
import { toHref } from '../routing';

export const itemView = (params: RouteParams, base: string): TemplateResult => {
  const id = params['id'] ?? '?';
  const item = findItem(id);
  return html`
    <article>
      <h2>Item #${id}</h2>
      <p>${item?.title ?? 'Unknown item.'}</p>
      <a href=${toHref(base)}>← Back to all items</a>
    </article>
  `;
};
