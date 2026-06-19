/**
 * @igor-ganov/feature-web-component
 *
 * Defines the `<feature-app base="/feature">` custom element. The host
 * application (Angular) delegates an entire URL subtree to this element; the
 * element then renders its own UI shell and drives an internal client-side
 * router (@igor-ganov/subtree-router) for every path under `base`.
 *
 * The element is intentionally dependency-light: it builds DOM imperatively
 * (no innerHTML), uses Shadow DOM for style encapsulation, and keeps semantic,
 * accessible markup.
 */

import { createSubtreeRouter, type Route, type SubtreeRouter } from '@igor-ganov/subtree-router';

type Attrs = Readonly<Record<string, string>>;

const el = (
  tag: string,
  attrs: Attrs = {},
  children: readonly (Node | string)[] = [],
): HTMLElement => {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  node.append(...children);
  return node;
};

const link = (href: string, label: string): HTMLAnchorElement => {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.textContent = label;
  return anchor;
};

const INBOX = [
  { id: '1', title: 'Welcome to the delegated subtree' },
  { id: '2', title: 'The URL changed without re-mounting Angular' },
  { id: '3', title: 'Navigation API intercepted this click' },
] as const;

const SENT = [
  { id: '101', title: 'Report: routing works in isolation' },
  { id: '102', title: 'Re: deep links survive a reload' },
] as const;

const messageList = (base: string, segment: string, items: readonly { id: string; title: string }[]): Node => {
  const list = el('ul', { class: 'list' });
  for (const item of items) {
    const row = el('li');
    row.append(link(`${base}/item/${item.id}`, `#${item.id} — ${item.title}`));
    list.append(row);
  }
  return el('div', {}, [el('h2', {}, [segment]), list]);
};

const buildRoutes = (base: string): readonly Route[] => [
  {
    pattern: '',
    render: () =>
      el('div', {}, [
        el('h2', {}, ['Feature home']),
        el('p', {}, ['This whole area is owned by a web component, not by Angular.']),
        el('p', {}, ['Open the Inbox or Sent folders — the Angular route never changes.']),
      ]),
  },
  { pattern: 'inbox', render: () => messageList(base, 'Inbox', INBOX) },
  { pattern: 'sent', render: () => messageList(base, 'Sent', SENT) },
  {
    pattern: 'item/:id',
    render: ({ params }) => {
      const id = params['id'] ?? '?';
      const found = [...INBOX, ...SENT].find((message) => message.id === id);
      return el('article', {}, [
        el('h2', {}, [`Message #${id}`]),
        el('p', {}, [found?.title ?? 'Unknown message.']),
        link(`${base}/inbox`, '← Back to inbox'),
      ]);
    },
  },
];

const fallback = (base: string): Route['render'] => () =>
  el('div', {}, [
    el('h2', {}, ['Not found in this feature']),
    el('p', {}, ['No internal route matched the current path.']),
    link(base, 'Go to feature home'),
  ]);

const buildShell = (base: string): { readonly fragment: DocumentFragment; readonly outlet: HTMLElement } => {
  const style = document.createElement('style');
  style.textContent = `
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

  const nav = el('nav', { 'aria-label': 'Feature navigation' }, [
    link(base, 'Home'),
    link(`${base}/inbox`, 'Inbox'),
    link(`${base}/sent`, 'Sent'),
  ]);

  const outlet = el('section', { class: 'outlet', role: 'region', 'aria-label': 'Feature content', tabindex: '-1' });

  const frame = el('div', { class: 'frame' }, [
    el('span', { class: 'badge' }, ['web component · own router']),
    nav,
    outlet,
  ]);

  const fragment = document.createDocumentFragment();
  fragment.append(style, frame);
  return { fragment, outlet };
};

const TAG = 'feature-app';

class FeatureAppElement extends HTMLElement {
  #router: SubtreeRouter | undefined;

  connectedCallback(): void {
    const base = this.getAttribute('base') ?? '/feature';
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' });
    const { fragment, outlet } = buildShell(base);
    root.replaceChildren(fragment);
    this.#router = createSubtreeRouter({
      base,
      outlet,
      routes: buildRoutes(base),
      fallback: fallback(base),
    });
  }

  disconnectedCallback(): void {
    this.#router?.dispose();
    this.#router = undefined;
  }
}

if (customElements.get(TAG) === undefined) {
  customElements.define(TAG, FeatureAppElement);
}

export { FeatureAppElement };
