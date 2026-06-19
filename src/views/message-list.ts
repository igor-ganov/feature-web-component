import { html } from 'lit';
import type { TemplateResult } from 'lit';
import type { Message } from '../model/messages';
import { toHref } from '../routing';

export const messageListView = (
  title: string,
  items: readonly Message[],
  base: string,
): TemplateResult => html`
  <h2>${title}</h2>
  <ul class="list">
    ${items.map(
      (item) => html`<li><a href=${toHref(base, `item/${item.id}`)}>#${item.id} — ${item.title}</a></li>`,
    )}
  </ul>
`;
