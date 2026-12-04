/**
 * Glossy ribbons behind the window for the Glass theme. Hidden by CSS in every
 * other theme. The colors and position come from the root's `data-section`
 * (see the Glass rules in theme.css and App.css), so the ribbons fade and
 * swing to new colors whenever the page changes.
 */
export const GlassBackdrop = () => (
  <div className="glass-backdrop" aria-hidden="true">
    <svg
      className="glass-ribbons"
      viewBox="0 0 1000 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="glass-ribbon-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" className="glass-ribbon-a" stopOpacity="0.15" />
          <stop offset="30%" className="glass-ribbon-a" stopOpacity="0.9" />
          <stop offset="62%" className="glass-ribbon-b" stopOpacity="0.85" />
          <stop offset="100%" className="glass-ribbon-a" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="glass-ribbon-thin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" className="glass-ribbon-b" stopOpacity="0.7" />
          <stop offset="100%" className="glass-ribbon-a" stopOpacity="0.5" />
        </linearGradient>
        <filter id="glass-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="glass-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="60" />
        </filter>
      </defs>

      {/* Soft glow under the main ribbon. */}
      <ellipse
        cx="520"
        cy="500"
        rx="380"
        ry="140"
        fill="url(#glass-ribbon-fill)"
        opacity="0.45"
        filter="url(#glass-glow)"
      />

      {/* Thin ribbon trailing the main one, slightly out of focus. */}
      <path
        d="M -100 600 C 200 470, 380 700, 620 540 C 800 420, 920 340, 1100 360 L 1100 405 C 920 385, 800 470, 630 585 C 380 745, 200 520, -100 645 Z"
        fill="url(#glass-ribbon-thin)"
        filter="url(#glass-soft)"
      />

      {/* Main ribbon. */}
      <path
        d="M -100 520 C 150 400, 350 640, 600 470 C 760 360, 900 260, 1100 290 L 1100 390 C 900 360, 780 470, 620 560 C 380 700, 150 500, -100 620 Z"
        fill="url(#glass-ribbon-fill)"
      />

      {/* Glossy highlight along its top edge. */}
      <path
        d="M -100 528 C 150 408, 350 648, 600 478 C 760 368, 900 268, 1100 298"
        fill="none"
        stroke="white"
        strokeOpacity="0.75"
        strokeWidth="3"
        filter="url(#glass-soft)"
      />
    </svg>
  </div>
);
