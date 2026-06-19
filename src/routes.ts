import { html } from 'lit';
import type { TemplateResult } from 'lit';
import type { Route, RouteContext } from '@igor-ganov/subtree-router';
// Importing the page modules registers their custom elements.
import './views/feature-list';
import './views/feature-item';
import './views/feature-counter';
import './views/feature-not-found';

/**
 * The single source of truth for this feature's internal routes. Each route is a
 * `pattern` plus a lambda that receives the router context and creates a Lit
 * component, propagating route params into it via property bindings (`.prop=`).
 * Routes are declared here and nowhere else.
 */
export const routes: readonly Route<TemplateResult>[] = [
  {
    pattern: '',
    render: ({ base }) => html`<feature-list .base=${base}></feature-list>`,
  },
  {
    pattern: 'item/:id',
    render: ({ params, base }) =>
      html`<feature-item .itemId=${params['id'] ?? ''} .base=${base}></feature-item>`,
  },
  {
    pattern: 'counter',
    render: () => html`<feature-counter></feature-counter>`,
  },
];

export const fallback = ({ base }: RouteContext): TemplateResult =>
  html`<feature-not-found .base=${base}></feature-not-found>`;
