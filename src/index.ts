/**
 * @igor-ganov/feature-web-component
 *
 * Defines the `<feature-app base="/feature">` custom element using Lit. The host
 * application (Angular) delegates an entire URL subtree to this element; the
 * element drives an internal client-side router (@igor-ganov/subtree-router) and
 * renders the active route with lit-html.
 *
 * Separation of concerns: the router is a headless logic layer (it only reports
 * the active match); this element is the view layer (it owns the Shadow DOM and
 * all rendering). The two never contend for DOM ownership.
 */

import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { TemplateResult } from 'lit';
import { createSubtreeRouter } from '@igor-ganov/subtree-router';
import type { RouteMatch, RouteParams, SubtreeRouter } from '@igor-ganov/subtree-router';

interface Message {
  readonly id: string;
  readonly title: string;
}

const INBOX: readonly Message[] = [
  { id: '1', title: 'Welcome to the delegated subtree' },
  { id: '2', title: 'The URL changed without re-mounting Angular' },
  { id: '3', title: 'Navigation API intercepted this click' },
];

const SENT: readonly Message[] = [
  { id: '101', title: 'Report: routing works in isolation' },
  { id: '102', title: 'Re: deep links survive a reload' },
];

const PATTERNS: readonly string[] = ['', 'inbox', 'sent', 'item/:id'];

const messageList = (title: string, items: readonly Message[], base: string): TemplateResult => html`
  <h2>${title}</h2>
  <ul class="list">
    ${items.map((item) => html`<li><a href="${base}/item/${item.id}">#${item.id} — ${item.title}</a></li>`)}
  </ul>
`;

const home = (): TemplateResult => html`
  <h2>Feature home</h2>
  <p>This whole area is owned by a Lit web component, not by Angular.</p>
  <p>Open the Inbox or Sent folders — the Angular route never changes.</p>
`;

const item = (params: RouteParams, base: string): TemplateResult => {
  const id = params['id'] ?? '?';
  const found = [...INBOX, ...SENT].find((message) => message.id === id);
  return html`
    <article>
      <h2>Message #${id}</h2>
      <p>${found?.title ?? 'Unknown message.'}</p>
      <a href="${base}/inbox">← Back to inbox</a>
    </article>
  `;
};

const notFound = (base: string): TemplateResult => html`
  <h2>Not found in this feature</h2>
  <p>No internal route matched the current path.</p>
  <a href="${base}">Go to feature home</a>
`;

// Strategy map: pattern -> view. Avoids branching on the active route.
const VIEWS: Readonly<Record<string, (params: RouteParams, base: string) => TemplateResult>> = {
  '': () => home(),
  inbox: (_params, base) => messageList('Inbox', INBOX, base),
  sent: (_params, base) => messageList('Sent', SENT, base),
  'item/:id': (params, base) => item(params, base),
};

const renderView = (match: RouteMatch | undefined, base: string): TemplateResult => {
  const view = match ? VIEWS[match.pattern] : undefined;
  return view && match ? view(match.params, base) : notFound(base);
};

@customElement('feature-app')
export class FeatureApp extends LitElement {
  static override styles = css`
    :host { display: block; font: 15px/1.5 system-ui, sans-serif; color: #1a1a2e; }
    .frame { border: 2px dashed #6c5ce7; border-radius: 12px; padding: 16px 20px; background: #f6f5ff; }
    .badge { display: inline-block; font-size: 12px; font-weight: 600; color: #6c5ce7; letter-spacing: .04em; text-transform: uppercase; }
    nav { display: flex; gap: 12px; margin: 10px 0 16px; }
    nav a { text-decoration: none; padding: 6px 12px; border-radius: 8px; color: #4834d4; background: #ece9ff; }
    nav a:hover { background: #ddd6ff; }
    a:focus-visible { outline: 3px solid #4834d4; outline-offset: 2px; }
    .list { list-style: none; padding: 0; display: grid; gap: 8px; }
    .list a { color: #4834d4; }
    h2 { margin-top: 0; }
  `;

  @property({ type: String }) base = '/feature';

  @state() private match: RouteMatch | undefined = undefined;

  #router: SubtreeRouter | undefined;

  override connectedCallback(): void {
    super.connectedCallback();
    this.#router = createSubtreeRouter({
      base: this.base,
      patterns: PATTERNS,
      onChange: (match) => {
        this.match = match;
      },
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#router?.dispose();
    this.#router = undefined;
  }

  override render(): TemplateResult {
    return html`
      <div class="frame">
        <span class="badge">web component · own router · Lit</span>
        <nav aria-label="Feature navigation">
          <a href=${this.base}>Home</a>
          <a href="${this.base}/inbox">Inbox</a>
          <a href="${this.base}/sent">Sent</a>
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
