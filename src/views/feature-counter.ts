import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';
import type { TemplateResult } from 'lit';
import { SignalWatcher } from '@lit-labs/signals';
import { count, decrement, increment, reset } from '../state/counter';

/**
 * Counter page. It *mutates* the shared signal; the value it changes also shows
 * in the root element's header. `SignalWatcher` re-renders this element whenever
 * any signal it reads (here, `count`) changes.
 */
@customElement('feature-counter')
export class FeatureCounter extends SignalWatcher(LitElement) {
  static override styles = css`
    :host { display: block; }
    h2 { margin-top: 0; }
    .counter { display: flex; align-items: center; gap: 12px; margin: 12px 0; }
    output { font-size: 28px; font-weight: 700; min-width: 3ch; text-align: center; font-variant-numeric: tabular-nums; }
    button { font: inherit; padding: 6px 14px; border: 1px solid #6c5ce7; border-radius: 8px; background: #ece9ff; color: #4834d4; cursor: pointer; }
    button:hover { background: #ddd6ff; }
    button:focus-visible { outline: 3px solid #4834d4; outline-offset: 2px; }
  `;

  override render(): TemplateResult {
    return html`
      <h2>Counter</h2>
      <p>This is shared signal state — the same value is shown in the header above (the root
         component) and changed here, with no prop drilling or events.</p>
      <div class="counter">
        <button @click=${decrement} aria-label="Decrement">−</button>
        <output aria-live="polite">${count.get()}</output>
        <button @click=${increment} aria-label="Increment">+</button>
      </div>
      <button @click=${reset}>Reset</button>
    `;
  }
}
