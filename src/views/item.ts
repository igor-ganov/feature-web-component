import { html } from 'lit';
import type { TemplateResult } from 'lit';
import type { RouteParams } from '@igor-ganov/subtree-router';
import { findMessage } from '../model/messages';
import { toHref } from '../routing';

export const itemView = (params: RouteParams, base: string): TemplateResult => {
  const id = params['id'] ?? '?';
  const message = findMessage(id);
  return html`
    <article>
      <h2>Message #${id}</h2>
      <p>${message?.title ?? 'Unknown message.'}</p>
      <a href=${toHref(base, 'inbox')}>← Back to inbox</a>
    </article>
  `;
};
