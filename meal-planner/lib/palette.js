/* Colourways, shared with the Link & PDF Shelf. Each is a main hue (h, chroma c) plus two
   complements (h2/c2, h3/c3). Every colour on the page is derived from them at fixed
   lightness, so text contrast holds in all of them, in light and dark mode.
   "H-E-B red" is the planner's original look and keeps the colours in styles.css.
   Runs in <head>, before the page draws, so the chosen colours show without a flash. */
(function (root) {
  const PAL = {
    heb: { n: 'H-E-B red', h: 22, c: 0.2, h2: 155, c2: 0.09, h3: 75, c3: 0.11, original: true },
    rose: { n: 'Dusky rose', h: 3, c: 0.1, h2: 175, c2: 0.06, h3: 75, c3: 0.11 },
    cerulean: { n: 'Cerulean', h: 232, c: 0.11, h2: 40, c2: 0.12, h3: 85, c3: 0.1 },
    cobalt: { n: 'Cobalt', h: 262, c: 0.17, h2: 70, c2: 0.13, h3: 195, c3: 0.08 },
    coal: { n: 'Coal', h: 255, c: 0.012, h2: 45, c2: 0.14, h3: 200, c3: 0.06 },
    fir: { n: 'Fir green', h: 160, c: 0.07, h2: 40, c2: 0.12, h3: 85, c3: 0.11 },
    wine: { n: 'Wine red', h: 15, c: 0.14, h2: 190, c2: 0.07, h3: 80, c3: 0.11 },
    pink: { n: 'Millennial pink', h: 15, c: 0.07, h2: 150, c2: 0.06, h3: 75, c3: 0.1 },
    amber: { n: 'Amber', h: 72, c: 0.15, h2: 275, c2: 0.13, h3: 195, c3: 0.08 },
    citron: { n: 'Citron', h: 108, c: 0.16, h2: 330, c2: 0.11, h3: 230, c3: 0.09 },
    aqua: { n: 'Aquamarine', h: 180, c: 0.1, h2: 30, c2: 0.12, h3: 295, c3: 0.1 },
    indigo: { n: 'Indigo', h: 280, c: 0.15, h2: 82, c2: 0.13, h3: 0, c3: 0.1 },
    mango: { n: 'Green mango', h: 128, c: 0.16, h2: 55, c2: 0.15, h3: 350, c3: 0.12 },
    bronze: { n: 'Bronze', h: 62, c: 0.09, h2: 205, c2: 0.07, h3: 30, c3: 0.1 },
    blaze: { n: 'Blaze orange', h: 44, c: 0.2, h2: 230, c2: 0.1, h3: 85, c3: 0.11 }, // #FA6607
  };
  const NAMES = ['--bg', '--panel', '--ink', '--muted', '--line', '--chip', '--accent', '--accent-ink', '--tag-ink', '--tag-bg', '--band', '--hi'];
  const o = (l, c, h) => `oklch(${l} ${+c.toFixed(4)} ${h})`;
  const ld = (a, b) => `light-dark(${a},${b})`;
  // Colours for the swatch in the picker: main, first and second complement.
  function swatch(k) {
    const p = PAL[k] || PAL.heb;
    return { main: o(0.48, p.c, p.h), comp: o(0.6, p.c2, p.h2), hi: o(0.72, p.c3, p.h3) };
  }
  function apply(k) {
    const key = PAL[k] ? k : 'heb', p = PAL[key], st = document.documentElement.style;
    document.documentElement.dataset.palette = key;
    for (const n of NAMES) st.removeProperty(n);
    if (p.original) return key; // styles.css already holds H-E-B red
    const { h, c, h2, c2, h3, c3 } = p;
    const v = {
      '--bg': ld(o(0.975, 0.008, h), o(0.17, 0.012, h)),
      '--panel': ld('#fff', o(0.215, 0.016, h)),
      '--ink': ld(o(0.24, 0.03, h), o(0.94, 0.012, h)),
      '--muted': ld(o(0.48, 0.03, h), o(0.76, 0.025, h)),
      '--line': ld(o(0.9, 0.016, h), o(0.33, 0.022, h)),
      '--chip': ld(o(0.94, Math.min(0.035, c * 0.35 + 0.005), h), o(0.29, 0.03, h)),
      '--accent': ld(o(0.48, c, h), o(0.8, c * 0.8, h)),
      '--accent-ink': ld('#fff', o(0.2, 0.02, h)),
      '--tag-ink': ld(o(0.42, c2, h2), o(0.88, c2 * 0.6, h2)),
      '--tag-bg': ld(o(0.95, c2 * 0.3 + 0.006, h2), o(0.3, c2 * 0.4, h2)),
      '--band': ld(o(0.48, c, h), o(0.8, c * 0.8, h)),
      '--hi': ld(o(0.6, c3, h3), o(0.82, c3, h3)),
    };
    for (const n in v) st.setProperty(n, v[n]);
    return key;
  }
  function setTheme(t) { // 'light', 'dark' or '' to follow the computer's setting
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
    else delete document.documentElement.dataset.theme;
  }
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  try { setTheme(get('mp-theme')); apply(get('mp-palette') || 'heb'); } catch (e) { /* default colours */ }
  root.MP_PALETTE = { PAL, apply, swatch, setTheme, get };
})(typeof window !== 'undefined' ? window : globalThis);
