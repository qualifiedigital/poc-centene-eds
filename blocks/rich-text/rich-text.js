// Edge Delivery drops inline colors, fonts and classes when a page is published, but keeps
// these tags. So the editor toolbar offers them as text styles (labels in _rich-text.json):
// sub/sup are buttons for the selected words, h5/h6 are paragraph styles.
const TEXT_STYLES = {
  sub: { tag: 'span', className: 'blue-text' },
  sup: { tag: 'span', className: 'serif-text' },
  h5: { tag: 'p', className: 'blue-text' },
  h6: { tag: 'p', className: 'serif-text' },
};

export default function decorate(block) {
  // Universal Editor edits the original tags, which rich-text.css styles the same way.
  if (block.dataset.aueResource) return;

  Object.entries(TEXT_STYLES).forEach(([selector, { tag, className }]) => {
    block.querySelectorAll(selector).forEach((original) => {
      const styled = document.createElement(tag);
      styled.className = className;
      styled.append(...original.childNodes);
      original.replaceWith(styled);
    });
  });
}
