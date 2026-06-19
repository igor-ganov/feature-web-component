import { signal } from '@lit-labs/signals';

/**
 * A single shared signal, defined once in this module. Any component that reads
 * `count.get()` inside its render (while using the `SignalWatcher` mixin) re-renders
 * automatically when the value changes — no prop drilling, no events. The root
 * element displays it; the counter page mutates it.
 */
export const count = signal(0);

export const increment = (): void => count.set(count.get() + 1);
export const decrement = (): void => count.set(count.get() - 1);
export const reset = (): void => count.set(0);
