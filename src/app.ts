import { render } from 'lit';
import type { TemplateResult } from 'lit';
import { createSubtreeRouter } from '@igor-ganov/subtree-router';
import type { SubtreeRouter } from '@igor-ganov/subtree-router';
import { routes, fallback } from './routes';

/** Lit's render is the commit adapter that bridges the generic router to lit-html. */
const litCommit = (view: TemplateResult, outlet: HTMLElement): void => {
  render(view, outlet);
};

/**
 * Application-root composition: wires the routes table to the router and Lit.
 * This is where the router is initialised — independent of any page component.
 */
export const createAppRouter = (base: string, outlet: HTMLElement): SubtreeRouter =>
  createSubtreeRouter({ base, routes, fallback, outlet, commit: litCommit });
