/**
 * One illustration per project, keyed by project id. Colors and hover motion
 * live in styles.css (.art-*). They are decorative, so hidden from screen readers.
 */
const svg = (body) =>
  `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;

const ticket = (x, y, cls = '') => `
  <g class="${cls}">
    <rect class="art-paper" x="${x}" y="${y}" width="132" height="68" rx="8"/>
    <rect class="art-ink" x="${x + 16}" y="${y + 18}" width="72" height="9" rx="4.5"/>
    <rect class="art-ink-soft" x="${x + 16}" y="${y + 40}" width="46" height="8" rx="4"/>
  </g>`;

const lane = (x, label) => `
  <rect class="art-panel" x="${x}" y="64" width="164" height="272" rx="14"/>
  <text class="art-text" x="${x + 16}" y="102">${label}</text>`;

const setRow = (y, weight, cls) => `
  <rect class="art-row" x="236" y="${y}" width="168" height="46" rx="10"/>
  <text class="art-text" x="252" y="${y + 29}">${weight}</text>
  <circle class="art-check ${cls}" cx="380" cy="${y + 23}" r="10"/>
  <path class="art-tick" d="M375.5 ${y + 23} l3.5 3.5 6-7"/>`;

const plane = (x, y, angle, cls = '') => `
  <g class="${cls}" transform="translate(${x} ${y}) rotate(${angle})">
    <path d="M0 -15 L3 -4 L16 4 V8 L3 4 L2 11 L6 15 V17 L0 15.5 L-6 17 V15 L-2 11 L-3 4 L-16 8 V4 L-3 -4 Z"/>
  </g>`;

const FINGERS = [
  [[250, 352], [212, 322], [190, 290], [205, 262], [232, 256]],
  [[250, 352], [232, 230], [228, 180], [226, 144], [225, 112]],
  [[232, 230], [266, 232], [276, 196], [273, 228], [268, 258]],
  [[266, 232], [297, 244], [308, 212], [302, 243], [295, 268]],
  [[250, 352], [323, 262], [335, 236], [328, 260], [320, 282]],
];

export const PROJECT_ART = {
  'ordering-system': svg(`
    ${lane(56, 'Preparing')}${lane(238, 'Ready')}${lane(420, 'Completed')}
    ${ticket(72, 122)}${ticket(72, 204, 'art-ticket-move')}
    ${ticket(254, 122)}
    ${ticket(436, 122)}${ticket(436, 204)}`),

  irontrack: svg(`
    <rect class="art-device" x="216" y="34" width="208" height="430" rx="32"/>
    <text class="art-text art-text-lg" x="236" y="90">Bench press</text>
    <text class="art-text art-text-dim" x="236" y="114">Last time 60 kg × 8</text>
    ${setRow(134, '60 kg × 8', 'art-check-1')}
    ${setRow(190, '62.5 kg × 8', 'art-check-2')}
    ${setRow(246, '62.5 kg × 7', 'art-check-3')}
    <rect class="art-button" x="236" y="310" width="168" height="46" rx="23"/>
    <text class="art-text art-text-dark" x="320" y="339" text-anchor="middle">Log set</text>`),

  skyscan: svg(`
    <g class="art-rings">
      <circle cx="320" cy="200" r="56"/><circle cx="320" cy="200" r="112"/><circle cx="320" cy="200" r="168"/>
      <path d="M320 20 V380 M140 200 H500"/>
    </g>
    <g class="art-sweep"><path d="M320 200 L320 32 A168 168 0 0 1 438.8 81.2 Z"/><path class="art-sweep-edge" d="M320 200 L438.8 81.2"/></g>
    <circle class="art-dot" cx="320" cy="200" r="5"/>
    ${plane(352, 158, 48, 'art-plane art-plane-near')}${plane(226, 128, 120, 'art-plane')}${plane(412, 286, -30, 'art-plane')}${plane(246, 300, 200, 'art-plane')}`),

  'air-drawing': svg(`
    <path class="art-stroke" pathLength="1" d="M225 112 C270 30 372 44 396 124 S470 250 520 190 S560 84 500 88"/>
    <g class="art-bones">${FINGERS.map((f) => `<path d="M${f.map((p) => p.join(' ')).join(' L')}"/>`).join('')}</g>
    <g class="art-joints">${[...new Set(FINGERS.flat().map((p) => p.join()))]
      .map((p) => p.split(','))
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`)
      .join('')}</g>
    <circle class="art-tip" cx="225" cy="112" r="11"/>`),
};
