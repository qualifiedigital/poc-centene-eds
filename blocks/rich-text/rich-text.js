// Edge Delivery drops inline colors, fonts and classes when a page is published, but keeps
// headings. So the toolbar offers h5 as "Blue text" and h6 as "Serif text" (labels in
// _rich-text.json), and they become styled paragraphs here.
const TEXT_STYLES = { h5: 'blue-text', h6: 'serif-text' };

export default function decorate(block) {
  // Universal Editor edits the original h5/h6, which rich-text.css styles the same way.
  if (block.dataset.aueResource) return;

  Object.entries(TEXT_STYLES).forEach(([tag, className]) => {
    block.querySelectorAll(tag).forEach((heading) => {
      const paragraph = document.createElement('p');
      paragraph.className = className;
      paragraph.append(...heading.childNodes);
      heading.replaceWith(paragraph);
    });
  });
}
