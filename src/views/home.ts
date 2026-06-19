import { html } from 'lit';
import type { TemplateResult } from 'lit';

export const homeView = (): TemplateResult => html`
  <h2>Feature home</h2>
  <p>This whole area is owned by a Lit web component, not by Angular.</p>
  <p>Open the Inbox or Sent folders — the Angular route never changes.</p>
`;
