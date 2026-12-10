import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');

test('Chromatica Research JSON datasets are valid and contain verified canonical links', () => {
  const forecast = JSON.parse(fs.readFileSync(path.join(ROOT, 'datasets/2027-photometric-forecast.json'), 'utf8'));
  assert.ok(forecast.anchors.length >= 7, 'Forecast must include 7 verified anchors');
  assert.ok(forecast.verifiedPairs.length >= 5, 'Forecast must include verified APCA pairs');
  assert.ok(forecast.sourceDispatch.startsWith('https://analogouscolor.com/journal/'));

  const halation = JSON.parse(fs.readFileSync(path.join(ROOT, 'datasets/apca-oled-halation-pairs.json'), 'utf8'));
  assert.equal(halation.vectors[0].apcaAbsLc, 107.8);
  assert.equal(halation.vectors[0].apcaSignedLc, -107.8);
  assert.equal(halation.vectors[2].halationSeverity, 'none');

  const arch = JSON.parse(fs.readFileSync(path.join(ROOT, 'datasets/architectural-ncs-ral-lrv-samples.json'), 'utf8'));
  assert.equal(arch.nordicNcs.length, 6);
  assert.equal(arch.germanRalClassic.length, 6);

  const aging = JSON.parse(fs.readFileSync(path.join(ROOT, 'datasets/aging-retina-contrast-drop.json'), 'utf8'));
  assert.equal(aging.samples.length, 5);
  assert.equal(aging.samples[4].agingEyeLc, 39.9);

  const semioticsCsv = fs.readFileSync(path.join(ROOT, 'datasets/global-chromatic-semiotics-16-cultures.csv'), 'utf8');
  assert.ok(semioticsCsv.includes('region_cluster,primary_prosperity_hex'));
  assert.ok(semioticsCsv.includes('Mainland China & Taiwan'));

  const dispatches = JSON.parse(fs.readFileSync(path.join(ROOT, 'datasets/chromatica-dispatches.json'), 'utf8'));
  assert.equal(dispatches.totalDispatches, 18);
  assert.equal(dispatches.dispatches.length, 18);
  for (const d of dispatches.dispatches) {
    assert.ok(d.url.startsWith('https://analogouscolor.com/journal/'), `${d.title} must link canonical journal URL`);
    assert.ok(d.markdownUrl.endsWith('.md'), `${d.title} must include .md twin URL`);
  }

  const citation = fs.readFileSync(path.join(ROOT, 'CITATION.cff'), 'utf8');
  assert.ok(citation.includes('cff-version: 1.2.0'));
  assert.ok(citation.includes('Sudarshan'));
});

test('All zero-dependency CLI examples execute cleanly', () => {
  for (const script of [
    'examples/01-oled-halation-check.mjs',
    'examples/02-aging-eye-simulation.mjs',
    'examples/03-oklab-tailwind-ramp.mjs',
  ]) {
    const out = execFileSync(process.execPath, [path.join(ROOT, script)], { encoding: 'utf8' });
    assert.ok(out.length > 40, `${script} must produce structured terminal output`);
  }
});

test('Liquid Glass SVG assets and animated motion demos exist and use valid XML entities', () => {
  const requiredSvgs = [
    'assets/hero-dark.svg',
    'assets/hero-light.svg',
    'assets/pipeline-dark.svg',
    'assets/pipeline-light.svg',
    'assets/pills/journal-dark.svg',
    'assets/pills/journal-light.svg',
    'assets/pills/datasets-dark.svg',
    'assets/pills/datasets-light.svg',
    'assets/pills/examples-dark.svg',
    'assets/pills/examples-light.svg',
    'assets/pills/llm-dark.svg',
    'assets/pills/llm-light.svg',
  ];

  for (const rel of requiredSvgs) {
    const abs = path.join(ROOT, rel);
    assert.ok(fs.existsSync(abs), `${rel} must exist`);
    const xml = fs.readFileSync(abs, 'utf8');
    assert.ok(xml.startsWith('<svg '), `${rel} must start with <svg`);
    assert.ok(!xml.includes('&bull;'), `${rel} must use &#8226; numeric entity rather than HTML &bull;`);
    assert.ok(!xml.includes('&rarr;'), `${rel} must use &#8594; numeric entity rather than HTML &rarr;`);
  }

  for (const media of ['assets/chromatica-demo.webp', 'assets/chromatica-demo.gif']) {
    const abs = path.join(ROOT, media);
    assert.ok(fs.existsSync(abs), `${media} must exist`);
    const stat = fs.statSync(abs);
    assert.ok(stat.size > 50_000, `${media} must contain animated media payload`);
  }

  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert.ok(readme.includes('./assets/hero-dark.svg'));
  assert.ok(readme.includes('./assets/chromatica-demo.webp'));
  assert.ok(readme.includes('./assets/pipeline-dark.svg'));
});

function parseHexRgb(hex) {
  const n = hex.replace('#', '');
  return {
    r: Number.parseInt(n.slice(0, 2), 16),
    g: Number.parseInt(n.slice(2, 4), 16),
    b: Number.parseInt(n.slice(4, 6), 16),
  };
}

function wcagRatio(fgHex, bgHex) {
  const lum = ({ r, g, b }) => {
    const f = (c) => {
      const v = c / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const l1 = lum(parseHexRgb(fgHex));
  const l2 = lum(parseHexRgb(bgHex));
  return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
}

function apcaSigned(fgHex, bgHex) {
  const y = ({ r, g, b }) =>
    0.2126729 * (r / 255) ** 2.4 +
    0.7151522 * (g / 255) ** 2.4 +
    0.0721750 * (b / 255) ** 2.4;
  const clamp = (v) => (v > 0.022 ? v : v + (0.022 - v) ** 1.414);
  const nTxt = clamp(y(parseHexRgb(fgHex)));
  const nBg = clamp(y(parseHexRgb(bgHex)));
  if (Math.abs(nBg - nTxt) < 0.0005) return 0;
  let out = 0;
  if (nBg > nTxt) {
    const s = (nBg ** 0.56 - nTxt ** 0.57) * 1.14;
    out = s < 0.1 ? 0 : s - 0.027;
  } else {
    const s = (nBg ** 0.65 - nTxt ** 0.62) * 1.14;
    out = s > -0.1 ? 0 : s + 0.027;
  }
  return Math.round(out * 1000) / 10;
}

test('Halation fixture verifies WCAG symmetry and signed APCA polarity asymmetry when fg/bg are reversed', () => {
  const halation = JSON.parse(fs.readFileSync(path.join(ROOT, 'datasets/apca-oled-halation-pairs.json'), 'utf8'));
  for (const vec of halation.vectors) {
    const fwdWcag = wcagRatio(vec.fg, vec.bg);
    const revWcag = wcagRatio(vec.bg, vec.fg);
    assert.equal(fwdWcag, vec.wcagRatio, `${vec.name}: forward WCAG mismatch`);
    assert.equal(revWcag, fwdWcag, `${vec.name}: reversed WCAG must stay identical`);

    const fwdSigned = apcaSigned(vec.fg, vec.bg);
    const revSigned = apcaSigned(vec.bg, vec.fg);
    assert.equal(fwdSigned, vec.apcaSignedLc, `${vec.name}: forward signed APCA mismatch`);
    assert.equal(Math.abs(fwdSigned), vec.apcaAbsLc, `${vec.name}: abs APCA mismatch`);
    assert.equal(vec.polarity, fwdSigned >= 0 ? 'dark-on-light' : 'light-on-dark');
    assert.ok(fwdSigned * revSigned < 0, `${vec.name}: reversing fg/bg must flip APCA polarity sign`);

    assert.ok(vec.reversed, `${vec.name}: missing reversed polarity fixture`);
    assert.equal(vec.reversed.fg, vec.bg);
    assert.equal(vec.reversed.bg, vec.fg);
    assert.equal(vec.reversed.wcagRatio, fwdWcag);
    assert.equal(vec.reversed.apcaSignedLc, revSigned);
    assert.equal(vec.reversed.apcaAbsLc, Math.abs(revSigned));
    assert.equal(vec.reversed.polarity, revSigned >= 0 ? 'dark-on-light' : 'light-on-dark');
  }
});
