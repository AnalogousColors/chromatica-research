// Runnable Example 01: Detect OLED Astigmatic Halation Risk in Dark Modes
// Full Monograph: https://analogouscolor.com/journal/apca-vs-wcag-2-1-the-emerging-contrast-paradigm-for-high-density-dark-modes
// Usage: node examples/01-oled-halation-check.mjs

function hexToRgb(hex) {
  const n = hex.replace('#', '');
  return {
    r: Number.parseInt(n.slice(0, 2), 16),
    g: Number.parseInt(n.slice(2, 4), 16),
    b: Number.parseInt(n.slice(4, 6), 16),
  };
}

function relativeLum(hex) {
  const { r, g, b } = hexToRgb(hex);
  const f = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function checkHalation(fg, bg) {
  const lFg = relativeLum(fg);
  const lBg = relativeLum(bg);
  const wcag = (Math.max(lFg, lBg) + 0.05) / (Math.min(lFg, lBg) + 0.05);
  const isOledDark = lBg < 0.05;
  const risk = isOledDark && lFg > 0.85 ? 'HALATION RISK (step fg toward #E4E4E7)' : 'SAFE';
  return { pair: `${fg} on ${bg}`, wcagRatio: Number(wcag.toFixed(2)), fgLum: Number(lFg.toFixed(3)), status: risk };
}

console.table([
  checkHalation('#FFFFFF', '#09090B'),
  checkHalation('#F8F7F4', '#09090B'),
  checkHalation('#E4E4E7', '#09090B'),
  checkHalation('#D4D4D8', '#09090B'),
]);
console.log('Full APCA-W3 0.0.98G-4g audit live: https://analogouscolor.com/verify');
