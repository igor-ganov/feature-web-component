import { html } from 'lit';
import type { TemplateResult } from 'lit';
import { ITEMS } from '../model/items';
import { toHref } from '../routing';

export const listView = (base: string): TemplateResult => html`
  <h2>Items</h2>
  <p>This subtree is routed by the web component. Click an item — the URL changes and only
     this component re-renders; Angular never reloads.</p>
  <ul class="list">
    ${ITEMS.map(
      (item) => html`<li><a href=${toHref(base, `item/${item.id}`)}>#${item.id} — ${item.title}</a></li>`,
    )}
  </ul>
`;
