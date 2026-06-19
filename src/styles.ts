import { css } from 'lit';

/** Styles for the root shell only. Page components style themselves. */
export const rootStyles = css`
  :host { display: block; font: 15px/1.5 system-ui, sans-serif; color: #1a1a2e; }
  .frame { border: 2px dashed #6c5ce7; border-radius: 12px; padding: 16px 20px; background: #f6f5ff; }
  .bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .badge { font-size: 12px; font-weight: 600; color: #6c5ce7; letter-spacing: .04em; text-transform: uppercase; }
  .count { font-size: 13px; font-weight: 600; color: #4834d4; background: #ece9ff; padding: 2px 10px; border-radius: 999px; font-variant-numeric: tabular-nums; }
  nav { display: flex; gap: 10px; margin: 12px 0 0; }
  nav a { text-decoration: none; padding: 6px 12px; border-radius: 8px; color: #4834d4; background: #ece9ff; }
  nav a:hover { background: #ddd6ff; }
  nav a:focus-visible { outline: 3px solid #4834d4; outline-offset: 2px; }
  .outlet { display: block; margin-top: 12px; }
`;
