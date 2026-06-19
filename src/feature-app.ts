import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { PropertyValues, TemplateResult } from 'lit';
import { createSubtreeRouter } from '@igor-ganov/subtree-router';
import type { RouteMatch, SubtreeRouter } from '@igor-ganov/subtree-router';
import { featureAppStyles } from './styles';
import { PATTERNS, toHref } from './routing';
import { renderView } from './views/render-view';

/**
 * `<feature-app>` — a Lit element that runs its own client-side router over a URL
 * subtree the host delegates to it.
 *
 * It is **mount-agnostic**: it carries no knowledge of *where* it lives. The host
 * (the routing authority) supplies the mount path at runtime via the `base`
 * property; the element only ever reasons in base-relative terms. Mount it at
 * `/feature`, `/admin`, or anywhere else without changing this package.
 */
@customElement('feature-app')
export class FeatureApp extends LitElement {
  static override styles = featureAppStyles;

  /** Absolute mount path, supplied by the host. Empty until the host sets it. */
  @property({ type: String }) base = '';

  @state() private match: RouteMatch | undefined = undefined;

  #router: SubtreeRouter | undefined;

  override connectedCallback(): void {
    super.connectedCallback();
    // Covers re-connection of an already-configured instance.
    if (this.#router === undefined && this.base !== '') this.#setupRouter();
  }

  override willUpdate(changed: PropertyValues<this>): void {
    // The host sets `base` as a property *after* connectedCallback, so the router
    // must be (re)created here, once the mount path is actually known.
    if (changed.has('base') && this.base !== '') this.#setupRouter();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#disposeRouter();
  }

  #setupRouter(): void {
    this.#disposeRouter();
    this.#router = createSubtreeRouter({
      base: this.base,
      patterns: PATTERNS,
      onChange: (match) => {
        this.match = match;
      },
    });
  }

  #disposeRouter(): void {
    this.#router?.dispose();
    this.#router = undefined;
  }

  override render(): TemplateResult {
    return html`
      <div class="frame">
        <span class="badge">web component · own router · Lit</span>
        <nav aria-label="Feature navigation">
          <a href=${toHref(this.base)}>Home</a>
          <a href=${toHref(this.base, 'inbox')}>Inbox</a>
          <a href=${toHref(this.base, 'sent')}>Sent</a>
        </nav>
        <section class="outlet" role="region" aria-label="Feature content" tabindex="-1">
          ${renderView(this.match, this.base)}
        </section>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'feature-app': FeatureApp;
  }
}
