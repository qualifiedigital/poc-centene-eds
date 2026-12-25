// Loads an AEM Adaptive Form (e.g. /content/forms/af/test-form) inside the EDS page.
// The form is rendered by AEM itself in an iframe, so its own CSS/JS (clientlibs) work unchanged.
import { aemHost } from '../../scripts/aem-host.js';

/** Finds the form path the author picked: a link or text starting with /content/. */
function readFormPath(block) {
  const link = block.querySelector('a[href*="/content/"]');
  const raw = link?.getAttribute('href')
    || [...block.querySelectorAll('p, div')]
      .map((el) => el.textContent?.trim())
      .find((txt) => txt && txt.startsWith('/content/'));
  if (!raw) return null;
  return new URL(raw, window.location.origin).pathname.replace(/\.html$/, '');
}

export default function decorate(block) {
  const formPath = readFormPath(block);
  if (!formPath) return;

  const iframe = document.createElement('iframe');
  // wcmmode=disabled: render the form as a visitor sees it, without author edit tools.
  iframe.src = `${aemHost()}${formPath}.html?wcmmode=disabled`;
  iframe.title = block.querySelector('a')?.title || 'AEM form';
  iframe.loading = 'lazy';
  iframe.className = 'aem-form-frame';

  block.replaceChildren(iframe);
}
