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
