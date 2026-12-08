// Runnable Example 02: Aging-Retina Blue Attenuation Simulator
// Full Monograph: https://analogouscolor.com/journal/why-colors-look-faded-to-older-eyes-the-biological-query-that-builds-trust
// Usage: node examples/02-aging-eye-simulation.mjs

function srgbToLinear(c8) {
  const v = c8 / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(lin) {
  const c = Math.max(0, Math.min(1, lin));
  const v = c <= 0.0031308 ? 12.92 * c : 1.055 * (c ** (1 / 2.4)) - 0.055;
  return Math.round(v * 255);
}

function simulateAgingEye(hex) {
  const clean = hex.replace('#', '');
  const r = srgbToLinear(Number.parseInt(clean.slice(0, 2), 16));
  const g = srgbToLinear(Number.parseInt(clean.slice(2, 4), 16));
  const b = srgbToLinear(Number.parseInt(clean.slice(4, 6), 16));

  const outR = linearToSrgb(0.95 * r + 0.05 * g);
  const outG = linearToSrgb(0.90 * g + 0.05 * b);
  const outB = linearToSrgb(0.58 * b); // Short-wavelength crystalline lens yellowing attenuation
  return '#' + [outR, outG, outB].map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase();
}

for (const sample of ['#1E40AF', '#0D9488', '#D97706', '#E4E4E7', '#93C5FD']) {
  console.log(`${sample} -> Aging Retina Perceived Hex: ${simulateAgingEye(sample)}`);
}
console.log('Full dataset: ./datasets/aging-retina-contrast-drop.json');
