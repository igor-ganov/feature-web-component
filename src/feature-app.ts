import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { PropertyValues, TemplateResult } from 'lit';
import { SignalWatcher } from '@lit-labs/signals';
import type { SubtreeRouter } from '@igor-ganov/subtree-router';
import { createAppRouter } from './app';
import { toHref } from './href';
import { count } from './state/counter';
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
export class FeatureApp extends SignalWatcher(LitElement) {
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
        <header class="bar">
          <span class="badge">web component · own router · Lit</span>
          <span class="count" aria-live="polite">count: ${count.get()}</span>
        </header>
        <nav aria-label="Feature navigation">
          <a href=${toHref(this.base)}>Items</a>
          <a href=${toHref(this.base, 'counter')}>Counter</a>
        </nav>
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
