import type { TemplateResult } from 'lit';
import type { RouteMatch, RouteParams } from '@igor-ganov/subtree-router';
import { listView } from './list';
import { itemView } from './item';
import { notFoundView } from './not-found';

type View = (params: RouteParams, base: string) => TemplateResult;

// Strategy map: pattern -> view. Keyed by the same patterns the router matches,
// so dispatching the active route needs no branching.
const VIEWS: Readonly<Record<string, View>> = {
  '': (_params, base) => listView(base),
  'item/:id': (params, base) => itemView(params, base),
};

export const renderView = (match: RouteMatch | undefined, base: string): TemplateResult => {
  const view = match ? VIEWS[match.pattern] : undefined;
  return view && match ? view(match.params, base) : notFoundView(base);
};
