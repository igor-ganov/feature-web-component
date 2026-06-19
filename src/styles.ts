import { css } from 'lit';

export const featureAppStyles = css`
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
