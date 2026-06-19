import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { PropertyValues, TemplateResult } from 'lit';
import type { SubtreeRouter } from '@igor-ganov/subtree-router';
import { createAppRouter } from './app';
import { rootStyles } from './styles';

/**
 * `<feature-app>` — the application *root* of the embedded feature. Its only jobs
 * are to own the outlet and initialise the router (from ./app). It holds no page
 * logic and no routes: pages are separate components and routes live in ./routes.
 *
 * It is **mount-agnostic**: the host supplies the mount path via the `base`
 * property at runtime. Because the host sets that property *after*
 * `connectedCallback` (and the outlet only exists after the first render), the
 * router is created in `updated`, once both `base` and the outlet are available.
 */
@customElement('feature-app')
export class FeatureApp extends LitElement {
  static override styles = rootStyles;

  @property({ type: String }) base = '';

  #router: SubtreeRouter | undefined;

  override updated(changed: PropertyValues<this>): void {
    if (changed.has('base') && this.base !== '') this.#setupRouter();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#router?.dispose();
    this.#router = undefined;
  }

  #setupRouter(): void {
    const outlet = this.renderRoot.querySelector('.outlet');
    if (!(outlet instanceof HTMLElement)) return;
    this.#router?.dispose();
    this.#router = createAppRouter(this.base, outlet);
  }

  override render(): TemplateResult {
    return html`
      <div class="frame">
        <span class="badge">web component · own router · Lit</span>
        <main class="outlet" role="region" aria-label="Feature content" tabindex="-1"></main>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'feature-app': FeatureApp;
  }
}
