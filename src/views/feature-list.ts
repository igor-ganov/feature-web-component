import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { TemplateResult } from 'lit';
import { ITEMS } from '../model/items';
import { toHref } from '../href';

/** Index page: lists the items. A real component, defined in its own file. */
@customElement('feature-list')
export class FeatureList extends LitElement {
  static override styles = css`
    :host { display: block; }
    h2 { margin-top: 0; }
    .list { list-style: none; padding: 0; display: grid; gap: 8px; }
    a { color: #4834d4; }
    a:focus-visible { outline: 3px solid #4834d4; outline-offset: 2px; }
  `;

  /** Mount path, injected by the route lambda. */
  @property({ type: String }) base = '';

  override render(): TemplateResult {
    return html`
      <h2>Items</h2>
      <p>This subtree is routed by the web component. Click an item — the URL changes and only
         this component re-renders; Angular never reloads.</p>
      <ul class="list">
        ${ITEMS.map(
          (item) => html`<li><a href=${toHref(this.base, `item/${item.id}`)}>#${item.id} — ${item.title}</a></li>`,
        )}
      </ul>
    `;
  }
}
