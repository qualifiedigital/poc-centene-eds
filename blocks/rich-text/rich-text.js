// Font and Text Color arrive as block classes (model fields classes_font / classes_color),
// so rich-text.css does the styling. The only script work is for Universal Editor.

// Id of the filter in _rich-text.json that configures the editor toolbar.
const RTE_FILTER = 'richtext';

export default function decorate(block) {
  // Point the text field at our toolbar. The attribute name depends on whether
  // editor-support-rte.js has already grouped the paragraphs. No-op on the published site.
  block.querySelectorAll('[data-richtext-prop="text"]').forEach((el) => {
    el.dataset.richtextFilter = RTE_FILTER;
  });
  block.querySelectorAll('[data-aue-prop="text"]').forEach((el) => {
    el.dataset.aueFilter = RTE_FILTER;
  });
}
