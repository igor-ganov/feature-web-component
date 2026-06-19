import { css } from 'lit';

/** Styles for the root shell only. Page components style themselves. */
export const rootStyles = css`
  :host { display: block; font: 15px/1.5 system-ui, sans-serif; color: #1a1a2e; }
  .frame { border: 2px dashed #6c5ce7; border-radius: 12px; padding: 16px 20px; background: #f6f5ff; }
  .badge { display: inline-block; font-size: 12px; font-weight: 600; color: #6c5ce7; letter-spacing: .04em; text-transform: uppercase; }
  .outlet { display: block; margin-top: 12px; }
`;
