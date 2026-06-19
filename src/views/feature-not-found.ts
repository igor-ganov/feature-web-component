import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { TemplateResult } from 'lit';
import { toHref } from '../href';

@customElement('feature-not-found')
export class FeatureNotFound extends LitElement {
  static override styles = css`
    :host { display: block; }
    h2 { margin-top: 0; }
    a { color: #4834d4; }
    a:focus-visible { outline: 3px solid #4834d4; outline-offset: 2px; }
  `;

  @property({ type: String }) base = '';

  override render(): TemplateResult {
    return html`
      <h2>Not found in this feature</h2>
      <p>No internal route matched the current path.</p>
      <a href=${toHref(this.base)}>Go to feature home</a>
    `;
  }
}
