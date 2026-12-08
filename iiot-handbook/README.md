# IIoT Handbook

This collection lives at `/iiot-handbook/` and shares the engineering handbook renderer. Edit the chapter in `md/` and its catalogue entry in `handbook.json`. Commit regenerated HTML alongside source changes for GitHub Pages.

Chapter 1 uses the revised manuscript dated 2026-12-02 from the shared ChatGPT conversation. The website edition uses the rendered manuscript as its source. Conceptual figures and interactive controls are website implementations. The three trend charts use the values plotted in the shared chapter. Worked examples and thresholds are synthetic and intended for teaching.

The page keeps written experiments, default results and chart data available without JavaScript. The browser labs operate locally. The worksheet only writes to the clipboard in response to its copy button, with a selectable text fallback.

```sh
npm run build:iiot-handbook
npm run test:iiot
npm run validate
```
