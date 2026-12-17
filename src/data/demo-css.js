// Small CSS rules that some lessons need. They are added to the HTML file only when the lesson uses them.
export const baseCss = `:root { --p-line: rgba(127, 127, 127, 0.35); --p-accent: #5b4bdb; --p-accent-ink: #fff; --p-muted: #6b6b6b; }
html[nve-theme='dark'] { --p-accent: #a99bff; --p-accent-ink: #17142e; --p-muted: #a0a0a8; }
body { margin: 0; padding: 24px; background: var(--nve-sys-layer-canvas-background); color: var(--nve-sys-text-color); font-family: var(--nve-ref-font-family, Inter, system-ui, sans-serif); }
#demo > nve-viewport, #demo > nve-grid, #demo > nve-code-block, #demo > nve-markdown, #demo > nve-code-textarea { width: 100%; }
#demo { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.out { margin: 0; font-size: 0.88rem; color: var(--p-muted); }`;

export const demoCss = {
  'demo-box': `.demo-box { display: inline-grid; place-items: center; min-width: 44px; min-height: 36px; padding: 0 10px; border-radius: 8px; background: var(--p-accent); color: var(--p-accent-ink); font-weight: 600; }
.demo-box.wide { display: grid; min-height: 44px; }`,
  'layout-frame': '.layout-frame { width: 100%; border: 1px dashed var(--p-line); border-radius: 10px; padding: 8px; }',
  swatches: `.swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; width: 100%; }
.sw { display: grid; gap: 4px; }
.sw span { height: 44px; border-radius: 8px; border: 1px solid var(--p-line); }
.sw code { font-size: 0.72rem; overflow-wrap: anywhere; }`,
  scale: `.scale { display: grid; gap: 8px; width: 100%; }
.scale-row { display: grid; grid-template-columns: 96px 1fr; align-items: center; gap: 10px; }
.scale-bar { display: block; background: var(--p-accent); }`,
  'icon-grid': `.icon-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px; width: 100%; }
.icon-tile { display: grid; justify-items: center; gap: 6px; padding: 12px 4px; border: 1px solid var(--p-line); border-radius: 10px; }
.icon-tile small { font-size: 0.68rem; color: var(--p-muted); text-align: center; overflow-wrap: anywhere; }`,
  'status-grid': `.status-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; width: 100%; }
.status-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.status-row code { font-size: 0.72rem; color: var(--p-muted); }`,
  layers: `.layers, .layers div { padding: 12px; border-radius: 8px; border: 1px solid var(--p-line); }
.layers { width: min(420px, 100%); }`,
  track: `.track { position: relative; height: 40px; border: 1px solid var(--p-line); border-radius: 999px; }
.ball { position: absolute; left: 0; top: 0; width: 38px; height: 38px; border-radius: 50%; background: var(--p-accent); }
.ball.right { left: calc(100% - 38px) !important; }`,
  pop: '.pop { padding: 16px; border: 1px solid var(--p-line); border-radius: 12px; background: var(--nve-sys-layer-popover-background); color: var(--nve-sys-layer-popover-color); box-shadow: 0 10px 30px rgba(0,0,0,.25); }',
  bars: `.bars { display: flex; align-items: flex-end; gap: 6px; padding: 10px; border: 1px solid var(--p-line); border-radius: 10px; min-height: 130px; }
.bars span { flex: 1; min-width: 12px; border-radius: 4px 4px 0 0; }`,
  vt: `.vt { display: grid; gap: 10px; }
.vt.list { grid-template-columns: 1fr; }
.vt:not(.list) { grid-template-columns: repeat(2, 1fr); }
@media (min-width: 520px) { .vt:not(.list) { grid-template-columns: repeat(4, 1fr); } }`,
  heat: `.heat { display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; }
.heat span { aspect-ratio: 1; border-radius: 3px; }`,
  'sr-only': '.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }',
  'resp-wrap': `.resp-wrap { container-type: inline-size; container-name: resp; }
.resp-wrap .compact { display: none; }
@container resp (max-width: 420px) { .resp-wrap .full { display: none !important; } .resp-wrap .compact { display: inline-flex; } }`,
  kbd: 'kbd { font-family: ui-monospace, monospace; font-size: .8rem; padding: 1px 6px; border: 1px solid var(--p-line); border-bottom-width: 2px; border-radius: 5px; }'
};
