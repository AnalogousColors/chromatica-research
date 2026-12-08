// Runnable Example 03: Hue-Stabilized OKLCH 50-950 Tailwind Ramp Preview
// Full Monograph: https://analogouscolor.com/journal/engineering-11-step-perceptual-oklab-shade-ramps-for-tailwind-css-systems
// Usage: node examples/03-oklab-tailwind-ramp.mjs

const STOPS = [
  { stop: 50, l: 0.97, cScale: 0.22 },
  { stop: 100, l: 0.93, cScale: 0.35 },
  { stop: 200, l: 0.87, cScale: 0.55 },
  { stop: 300, l: 0.78, cScale: 0.78 },
  { stop: 400, l: 0.69, cScale: 0.92 },
  { stop: 500, l: 0.60, cScale: 1.00 },
  { stop: 600, l: 0.52, cScale: 0.96 },
  { stop: 700, l: 0.44, cScale: 0.88 },
  { stop: 800, l: 0.36, cScale: 0.74 },
  { stop: 900, l: 0.28, cScale: 0.58 },
  { stop: 950, l: 0.20, cScale: 0.44 },
];

function emitTailwindTheme(name, baseChroma, hueDeg) {
  const lines = STOPS.map(({ stop, l, cScale }) => {
    // Compensate warm yellow hues slightly above L=0.7 to avoid muddy ochre shift
    const hueCompensation = hueDeg >= 65 && hueDeg <= 105 && l < 0.72 ? (0.72 - l) * 14 : 0;
    const h = Number((hueDeg - hueCompensation).toFixed(1));
    const c = Number((baseChroma * cScale).toFixed(4));
    return `  --color-${name}-${stop}: oklch(${l.toFixed(3)} ${c} ${h});`;
  });
  return `@theme {\n${lines.join('\n')}\n}`;
}

console.log(emitTailwindTheme('bio-teal', 0.11, 184));
console.log('\nInteractive generator: https://analogouscolor.com/tailwind-shades');
