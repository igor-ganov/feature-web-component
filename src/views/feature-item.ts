import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { TemplateResult } from 'lit';
import { findItem } from '../model/items';
import { toHref } from '../href';

/** Detail page. The `:id` route parameter is propagated here as `itemId`. */
@customElement('feature-item')
export class FeatureItem extends LitElement {
  static override styles = css`
    :host { display: block; }
    h2 { margin-top: 0; }
    a { color: #4834d4; }
    a:focus-visible { outline: 3px solid #4834d4; outline-offset: 2px; }
  `;

  @property({ type: String }) itemId = '';
  @property({ type: String }) base = '';

  override render(): TemplateResult {
    const item = findItem(this.itemId);
    return html`
      <article>
        <h2>Item #${this.itemId}</h2>
        <p>${item?.title ?? 'Unknown item.'}</p>
        <a href=${toHref(this.base)}>← Back to all items</a>
      </article>
    `;
  }
}
