# IIoT Handbook

This collection lives at `/iiot-handbook/` and shares the engineering handbook renderer. Edit chapters in `md/` and their catalogue entries in `handbook.json`. Commit regenerated HTML alongside source changes for GitHub Pages.

| Chapter | Question | Source |
|---|---|---|
| 1 | What are intelligent industrial systems? | Revised ChatGPT manuscript (2026-12-02), condensed for the website on 2026-12-08 |
| 2 | Why do we need them? | Revised ChatGPT manuscript (evidence date 2026-12-06), condensed for the website on 2026-12-08 |
| 3 | How does the physical world they interact with work? | ChatGPT manuscript (evidence date 2026-12-08), condensed for the website on 2026-12-14 |
| 4 | How do machines perceive and act on the physical world? | ChatGPT manuscript (version 2.0, December 2026), condensed for the website on 2026-12-14 with lighter maths |
| 5 | How do machines regulate physical processes and coordinate their behavior? | ChatGPT manuscript (version 2.0, December 2026), condensed for the website on 2026-12-20 with no control mathematics |

The website editions keep the explanations, worked conveyor case and references, and drop the exercises, quizzes and acceptance-criteria tables of the source manuscripts. Like the agent handbook, each chapter ends with a short FAQ, the glossary terms it introduces and a revision history. Worked examples, thresholds and timings are synthetic and intended for teaching. Case-study figures are as reported by their sources.

## Figures

Figures are built from the `ix-` component system in `/assets/css/iiot-handbook.css` (HTML/CSS diagrams that reflow on narrow screens, plus inline SVG for charts and illustrations). They use theme tokens only, so they work in both site themes.

- `data-ix-anim` marks an animated figure. `/assets/js/iiot-handbook.mjs` adds a pause button and pauses it while off-screen. Reduced-motion users see a static figure.
- `data-ix="…"` marks an interactive figure (`loadshare`, `freshness`, `bottleneck`, `warning`, `buffer`, `gearbox`, `thermal`, `resonance`, `beltload`, `drivemargin`, `loop`, `encoder`, `alias`, `stall`, `transport`, `valve`, `regulate`, `windup`, `scan`, `ladder`, `sharing`, `sequence`, `diagnose`). A figure can be both animated and interactive, like the gearbox. Every interactive figure renders a meaningful default state without JavaScript; its controls (`.ix-live`) are revealed only when the script runs.

The renderer adds the module script only when a chapter contains one of these hooks.

```sh
npm run build:iiot-handbook
npm run test:iiot
npm run validate
```
