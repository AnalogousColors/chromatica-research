<div align="center">

<a href="https://analogouscolor.com/journal">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
    <img alt="Chromatica. by Analogous Design Lab — Applied Color Science Journal &amp; Open Datasets" src="./assets/hero-light.svg" width="100%">
  </picture>
</a>

<br />
<br />

<p align="center">
  <a href="https://analogouscolor.com/journal"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/pills/journal-dark.svg"><img alt="Read Journal" src="./assets/pills/journal-light.svg" height="40"></picture></a>&#8194;<a href="./datasets/2027-photometric-forecast.json"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/pills/datasets-dark.svg"><img alt="2027 OKLCH Dataset" src="./assets/pills/datasets-light.svg" height="40"></picture></a>&#8194;<a href="./examples"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/pills/examples-dark.svg"><img alt="Code Examples" src="./assets/pills/examples-light.svg" height="40"></picture></a>&#8194;<a href="./CHROMATICA_LLM_PACK.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/pills/llm-dark.svg"><img alt="LLM Source Pack" src="./assets/pills/llm-light.svg" height="40"></picture></a>
</p>

<br />
<br />

**Reproducible OKLCH token benchmarks, APCA-W3 dark-mode halation test vectors, 2027 photometric forecasts, and citation syllabus backing [Chromatica Journal](https://analogouscolor.com/journal) by [Analogous Design Lab](https://analogouscolor.com/research).**

[Agent Index](./CHROMATICA_AGENT_INDEX.md) &bull; [Contribution Syllabus](./CONTRIBUTING.md) &bull; [RSS Feed](https://analogouscolor.com/journal/feed.xml)

<br />

<a href="https://analogouscolor.com/journal">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://analogouscolor.com/api/badge/chromatica-latest.svg?theme=dark">
    <img alt="Latest Chromatica Journal Research Dispatch" src="https://analogouscolor.com/api/badge/chromatica-latest.svg?theme=light" width="640">
  </picture>
</a>

<br />
<br />

### Live Interactive Motion Showcase

<a href="https://analogouscolor.com/journal">
  <picture>
    <source type="image/webp" srcset="./assets/chromatica-demo.webp">
    <img alt="Chromatica Journal Light and Dark Polarity Motion Showcase" src="./assets/chromatica-demo.gif" width="880">
  </picture>
</a>

<br />
<br />

### 4-Stage Research &amp; Metrology Pipeline

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/pipeline-dark.svg">
  <img alt="Chromatica 4-Stage Perceptual Color Research Pipeline" src="./assets/pipeline-light.svg" width="100%">
</picture>

</div>

---

### Why This Repository Exists

Most engineering and architectural teams searching for quantitative answers on **OKLCH gamut clamping**, **APCA dark-mode halation**, **Nordic NCS / German RAL architectural standards**, or **aging-retina contrast attenuation** find fragmented forum threads rather than reproducible numbers.

This companion library publishes **MIT-licensed JSON & CSS benchmark datasets** alongside **runnable Node 22+ calculation scripts**, structured abstracts, and direct canonical links to full laboratory dispatches on [`analogouscolor.com/journal`](https://analogouscolor.com/journal).

---

### Featured Verified Benchmark Datasets

| Dataset | Summary &amp; Backing Research | Access |
| :--- | :--- | :--- |
| **2027 Photometric OKLCH Forecast** | Warm Charcoal (`#2D2B28`) on Champagne (`#F7E7CE`) (`87.7 Lc`), Bio-Teal (`#0D9488`), Olive Green (`#556B2F`), Dusk Indigo (`#3B3A54`) + Tailwind v4 `@theme`. | [`2027-photometric-forecast.json`](./datasets/2027-photometric-forecast.json) &middot; [`CSS`](./datasets/2027-photometric-forecast.css) |
| **APCA-W3 &amp; OLED Halation Vectors** | Empirical contrast measurements isolating `#FFFFFF` on `#09090B` (`107.8 Lc` / Severe) vs stepped `#E4E4E7` on `#09090B` (`90.4 Lc` / Safe). | [`apca-oled-halation-pairs.json`](./datasets/apca-oled-halation-pairs.json) |
| **Architectural NCS &amp; RAL Samples** | Nordic **NCS** (`Stockholmsvit`, `Falu Röd`, `Gotland Limestone`) &amp; German **RAL Classic** (`RAL 7016`, `9016`, `9010`, `6005`) mapped cleanly to OKLCH. | [`architectural-ncs-ral-lrv-samples.json`](./datasets/architectural-ncs-ral-lrv-samples.json) |
| **Aging-Retina Contrast Loss Matrix** | Measured `APCA Lc` &amp; `WCAG 2.1` drops across simulated short-wavelength lens attenuation (`58%` blue transmission). | [`aging-retina-contrast-drop.json`](./datasets/aging-retina-contrast-drop.json) |
| **Global Chromatic Semiotics Matrix** | Cross-cultural UI meaning across `8` regional clusters (East Asia red-gain conventions, Nordic daylight neutrals, India ochre). | [`global-chromatic-semiotics-16-cultures.csv`](./datasets/global-chromatic-semiotics-16-cultures.csv) |
| **Full Chromatica Dispatch Catalog** | Machine-readable index of all `18` Chromatica dispatches with canonical HTML and raw `.md` endpoints. | [`chromatica-dispatches.json`](./datasets/chromatica-dispatches.json) |

---

### Runnable Terminal Examples (Zero Dependencies)

Run any calculation directly in Node 22+:

```bash
node examples/01-oled-halation-check.mjs
node examples/02-aging-eye-simulation.mjs
node examples/03-oklab-tailwind-ramp.mjs
```

| Script | What It Computes | Backing Dispatch |
| :--- | :--- | :--- |
| [`examples/01-oled-halation-check.mjs`](./examples/01-oled-halation-check.mjs) | Evaluates OLED astigmatic halation thresholds vs stepped zinc inks. | [`APCA vs WCAG 2.1`](https://analogouscolor.com/journal/apca-vs-wcag-2-1-the-emerging-contrast-paradigm-for-high-density-dark-modes) |
| [`examples/02-aging-eye-simulation.mjs`](./examples/02-aging-eye-simulation.mjs) | Simulates presbyopic crystalline lens blue attenuation on HEX tokens. | [`Older Eyes Study`](https://analogouscolor.com/journal/why-colors-look-faded-to-older-eyes-the-biological-query-that-builds-trust) |
| [`examples/03-oklab-tailwind-ramp.mjs`](./examples/03-oklab-tailwind-ramp.mjs) | Synthesizes hue-compensated `50–950` Tailwind `@theme` OKLCH scales. | [`11-Step OKLAB Ramps`](https://analogouscolor.com/journal/engineering-11-step-perceptual-oklab-shade-ramps-for-tailwind-css-systems) |

---

### Complete Research Syllabus (`18` Open Dispatches)

#### 1. Design Systems, OKLCH &amp; 2027 Forecasts
* **2027 Color Trends: Warm Neutrals, Olive Botanicals, Champagne &amp; OKLCH Systems** &mdash; Replacing sterile white UI canvases with glare-free Champagne and Bio-Teal anchors backed by APCA scoring. &rarr; [Read Monograph](https://analogouscolor.com/journal/2027-color-trends-and-oklch-design-palettes)
* **Engineering 11-Step Perceptual OKLAB Shade Ramps for Tailwind CSS Systems** &mdash; Solving muddy mid-tones and the Abney effect across 50&ndash;950 scales. &rarr; [Read Monograph](https://analogouscolor.com/journal/engineering-11-step-perceptual-oklab-shade-ramps-for-tailwind-css-systems)
* **Why Modern Design Systems Are Migrating from HSL to OKLCH** &mdash; Breakdown of HSL luminance distortion and the Helmholtz-Kohlrausch effect. &rarr; [Read Monograph](https://analogouscolor.com/journal/why-modern-design-systems-are-migrating-from-hsl-to-oklch)
* **The Physics of Wide-Gamut Color (Display P3 &amp; OKLCH)** &mdash; Human cone spectral sensitivity and gamut clipping boundaries. &rarr; [Read Monograph](https://analogouscolor.com/journal/the-physics-of-wide-gamut-color-why-display-p3-and-oklch-defy-traditional-css-gamuts)
* **Why Analogous Colors Dominate Modern Design** &mdash; Narrow-arc harmony physics across modern desktop and mobile operating systems. &rarr; [Read Monograph](https://analogouscolor.com/journal/why-analogous-colors-dominate-modern-design)

#### 2. Accessibility, APCA-W3 &amp; Retinal Psychophysics
* **APCA vs WCAG 2.1 for High-Density Dark Modes** &mdash; Why mathematically passing WCAG ratios still cause OLED halation fatigue, plus spatial frequency fixes. &rarr; [Read Monograph](https://analogouscolor.com/journal/apca-vs-wcag-2-1-the-emerging-contrast-paradigm-for-high-density-dark-modes)
* **Why Colors Look Faded to Older Eyes** &mdash; Nuclear sclerosis, senile miosis, short-wavelength blue attenuation, and accessible aging-retina design tokens. &rarr; [Read Monograph](https://analogouscolor.com/journal/why-colors-look-faded-to-older-eyes-the-biological-query-that-builds-trust)
* **Retinal Lateral Inhibition &amp; the Bezold Optical Assimilation Effect** &mdash; Why identical hex swatches shift perceived chroma across light and dark borders. &rarr; [Read Monograph](https://analogouscolor.com/journal/retinal-lateral-inhibition-designing-palettes-for-the-bezold-optical-assimilation-effect)

#### 3. Architectural Optics, Industrial Standards &amp; Pigments
* **NCS Natural Colour System: Nordic Architectural Standard** &mdash; Ewald Hering's opponent-color notation mapped into digital HEX and OKLCH tokens. &rarr; [Read Monograph](https://analogouscolor.com/journal/ncs-natural-colour-system-the-nordic-architectural-standard-with-zero-english-competition)
* **RAL to HEX: German Industrial Color Standard in Digital BIM** &mdash; Spectrophotometric mapping and metameric error suppression. &rarr; [Read Monograph](https://analogouscolor.com/journal/ral-to-hex-the-german-industrial-color-standard-architects-actually-use)
* **Light Reflectance Value (LRV) &amp; ASTM C609 Photometry** &mdash; Integrating sphere spectroscopy and LEED v4.1 daylighting. &rarr; [Read Monograph](https://analogouscolor.com/journal/light-reflectance-value-lrv-and-photometric-color-systems-in-sustainable-architecture)
* **The Cadmium vs. Phthalo Paradox** &mdash; Kubelka-Munk radiative transfer and why physical RYB paint mixing diverges from linear sRGB. &rarr; [Read Monograph](https://analogouscolor.com/journal/the-cadmium-vs-phthalo-paradox-why-physical-ryb-mixing-defies-digital-gamuts)

#### 4. Global Chromatic Semiotics &amp; Cultural Heritage
* **Nihon no Dentōshoku: Japan's 465 Traditional Heritage Colors** &mdash; Historical rank dye chemistry and JIS Z 8102 digital tokens. &rarr; [Read Monograph](https://analogouscolor.com/journal/nihon-no-dent-shoku-japan-s-traditional-heritage-color-palette)
* **Obangsaek: Korea's Five Cardinal Colors** &mdash; Dancheong architectural palettes mapped to modern Seoul design tokens. &rarr; [Read Monograph](https://analogouscolor.com/journal/obangsaek-korea-s-five-cardinal-colors-and-cultural-meaning)
* **Global Chromatic Semiotics Across 16 World Cultures** &mdash; Multi-region CSS tokens for financial tickers, warning states, and localization. &rarr; [Read Monograph](https://analogouscolor.com/journal/global-chromatic-semiotics-localizing-analogous-brand-systems-across-16-world-cultures)
* **British vs. American Colour (`BS 5252` &amp; `BS 4800`)** &mdash; Orthography, maritime daylight optics, and multi-locale token architecture. &rarr; [Read Monograph](https://analogouscolor.com/journal/british-vs-american-colour-why-colour-opens-low-kd-ranking-in-commonwealth-markets)
* **Biophilic Chromatic Harmonies** &mdash; Mediterranean terracotta, ochre, and chlorophyll sequences for calm UI surfaces. &rarr; [Read Monograph](https://analogouscolor.com/journal/biophilic-chromatic-harmonies-engineering-terracotta-ochre-and-sage-sequences)
* **Paleta de Cores Análogas (PT-BR Guide)** &mdash; Burle Marx modernism and high-irradiance OKLCH calibration. &rarr; [Read Monograph](https://analogouscolor.com/journal/paleta-de-cores-an-logas-brazilian-portuguese-color-palette-guide)

---

### Related Open-Source Engines (`@AnalogousColors`)

* [`apca-oklch-metrology`](https://github.com/AnalogousColors/apca-oklch-metrology) &mdash; APCA-W3 `0.0.98G-4g`, halation checks, and OKLCH harmonies (MIT)
* [`dtcg-tailwind-exporter`](https://github.com/AnalogousColors/dtcg-tailwind-exporter) &mdash; W3C DTCG 1.0 JSON &amp; Tailwind v4 `@theme` exporter (MIT)
* [`figma-variables-studio`](https://github.com/AnalogousColors/figma-variables-studio) &mdash; Open-source Figma plugin with Starter Free-Tier Light/Dark fallback (MIT)
* **Propose a Research Topic:** [Open a Research Request](https://github.com/AnalogousColors/chromatica-research/issues/new/choose)
