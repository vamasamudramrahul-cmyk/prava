// Official NVIDIA Elements examples used by the "example" lessons: [label, official example id].
export const G = (...a) => a;
export const gridTopics = {
  columns: [['Fixed width', 'grid-column-width'], ['One pinned column', 'grid-column-fixed'], ['Several pinned columns', 'grid-column-multi-fixed'], ['Align start', 'grid-column-align-start'], ['Align centre', 'grid-column-align-center'], ['Align end', 'grid-column-align-end'], ['Column actions', 'grid-column-action']],
  select: [['Pick one row', 'grid-single-select'], ['Pick many rows', 'grid-multi-select'], ['Bulk actions', 'grid-bulk-actions']],
  sort: [['Sort buttons', 'grid-row-sort'], ['Sort and visibility', 'grid-sort-visibility']],
  rows: [['Row actions', 'grid-row-action'], ['Row groups', 'grid-row-groups'], ['Striped rows', 'grid-stripe'], ['Footer', 'grid-footer'], ['Rich content', 'grid-content']],
  paging: [['Pagination', 'grid-pagination'], ['Scroll inside', 'grid-scroll'], ['Full height', 'grid-full-height']],
  looks: [['Display settings', 'grid-display-settings'], ['Flat', 'grid-flat'], ['Full', 'grid-full'], ['Card', 'grid-card'], ['Card with tabs', 'grid-card-tabs'], ['Placeholder', 'grid-placeholder']],
  panels: [['Panel grid', 'grid-panel-grid']],
  keys: [['Keyboard navigation', 'grid-keynav'], ['Focus types', 'grid-focus-types']]
};
export const formsTopics = {
  layouts: [['Kitchen sink', 'forms-kitchen-sink'], ['Vertical', 'forms-vertical'], ['Vertical inline', 'forms-vertical-inline'], ['Horizontal', 'forms-horizontal'], ['Horizontal inline', 'forms-horizontal-inline'], ['Fit text', 'forms-fit-text'], ['Hidden message icon', 'forms-hidden-message-icon'], ['Muted', 'forms-prominence-muted']],
  validation: [['Error group', 'forms-validation-error-group'], ['Success group', 'forms-validation-success-group']],
  actions: [['Search and clear', 'forms-actions-search-clear'], ['Label action', 'forms-actions-label-action'], ['Prefix and suffix', 'forms-actions-prefix-suffix']]
};
export const codeBlock = [['Basic', 'code-code-block'], ['Embedded languages', 'code-code-block-embedded-languages'], ['Flat', 'code-code-block-flat'], ['Theme', 'code-code-block-theme'], ['Copy button', 'code-code-block-copy'], ['Line numbers', 'code-code-block-line-numbers'], ['Highlight lines', 'code-code-block-highlight'], ['Overflow', 'code-code-block-overflow'], ['Line wrap', 'code-code-block-line-wrap'], ['Header and footer', 'code-code-block-header-footer'], ['Container', 'code-code-block-container'], ['Bracket colours', 'code-code-block-bracket-coloring']];
export const codeTextarea = [['Basic', 'code-code-textarea'], ['Bracket colours', 'code-code-textarea-bracket-coloring'], ['Embedded languages', 'code-code-textarea-embedded-languages'], ['Flat', 'code-code-textarea-flat']];
export const markdown = [['Basic', 'markdown-markdown'], ['From a template', 'markdown-markdown-from-template'], ['Combined', 'markdown-markdown-combined-from-template'], ['Kitchen sink', 'markdown-markdown-kitchen-sink-from-template']];
export const viewport = { viewport: [['Pan and zoom', 'viewport-viewport'], ['Interactive content', 'viewport-viewport-interactive-content'], ['Commands', 'viewport-viewport-commands'], ['Background', 'viewport-viewport-background']], detailset: [['Basic', 'viewport-detailset'], ['Thresholds', 'viewport-detailset-thresholds'], ['Interactive content', 'viewport-detailset-interactive-content'], ['Interactive services', 'viewport-detailset-interactive-services'], ['Container', 'viewport-detailset-container']], gridlines: [['Lines', 'viewport-gridlines'], ['Dots', 'viewport-gridlines-dots'], ['Crosses', 'viewport-gridlines-crosses']], minimap: [['Basic', 'viewport-minimap'], ['Custom content', 'viewport-minimap-custom-content']], zoom: [['Vertical', 'viewport-zoom-range'], ['Horizontal', 'viewport-zoom-range-horizontal']] };
export const media = {
  controller: [['Full player', 'media-controller'], ['Custom commands', 'media-controller-commands'], ['In a card', 'media-controller-card']],
  pause: [['Pause button', 'media-pause-button']], seek: [['Seek buttons', 'media-seek-button']], mute: [['Mute button', 'media-mute-button']],
  loop: [['Loop button', 'media-loop-button'], ['Already looping', 'media-loop-button-initially-looping']], pip: [['Picture in picture', 'media-pip-button']],
  fullscreen: [['Full screen button', 'media-fullscreen-button']], rate: [['Playback speed', 'media-playback-rate-select'], ['Disabled', 'media-playback-rate-select-disabled']],
  time: [['Time range', 'media-time-range'], ['With buffered ranges', 'media-time-range-buffered-ranges']], volume: [['Volume range', 'media-volume-range']]
};
export const monaco = {
  input: [['Basic', 'monaco-input'], ['Optional settings', 'monaco-input-with-optional-attributes'], ['Read only', 'monaco-input-read-only'], ['Disabled', 'monaco-input-disabled'], ['In a form control', 'monaco-input-control']],
  diffInput: [['Basic', 'monaco-diff-input'], ['Optional settings', 'monaco-diff-input-with-optional-attributes'], ['Read only', 'monaco-diff-input-read-only'], ['Disabled', 'monaco-diff-input-disabled'], ['In a form control', 'monaco-diff-input-control']]
};
export const markdownCss = [['CSS utility', 'markdown-markdown-css-utility']];
export const allExampleIds = () => [...Object.values(gridTopics), ...Object.values(formsTopics), codeBlock, codeTextarea, markdown, ...Object.values(viewport), ...Object.values(media), ...Object.values(monaco), markdownCss].flat().map((x) => x[1]);
