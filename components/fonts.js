import { Global } from '@emotion/react'

// Design tokens. Every colour on the site comes from these CSS variables.
// The site is always dark: the lantern only makes sense at night.
// Font files are self-hosted through @fontsource (imported in _app.js).
const Fonts = () => (
  <Global
    styles={`
      body {
        --paper: #0b1626;
        --card: #12273f;
        --ink: #f4f9fb;
        --ink-soft: #b9ceda;
        --line: #35536c;
        --accent: #ffd68a;
        --on-accent: #0b1626;
        overflow-x: clip;
      }
      ::selection { background: var(--accent); color: var(--on-accent); }
      :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
      main { position: relative; z-index: 1; }

      @keyframes lantern { 0%, 100% { opacity: 1 } 38% { opacity: .86 } 52% { opacity: .96 } 71% { opacity: .82 } }
      @keyframes drift { 0%, 100% { transform: translate(0, 0) } 50% { transform: translate(14px, -22px) } }
      .lantern-glow { animation: lantern 5s ease-in-out infinite; }
      @media (min-width: 62em) { .small-only { display: none; } }
      @media (max-width: 61.99em) { .wide-only { display: none; } }
      @media (max-width: 47.99em) { .not-phone { display: none; } }
      @media (min-width: 62em) and (max-width: 85em) { .lamp-mid { display: none; } }
      .firefly { animation: drift 9s ease-in-out infinite; }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { transition: none !important; animation: none !important; }
      }
    `}
  />
)

export default Fonts
