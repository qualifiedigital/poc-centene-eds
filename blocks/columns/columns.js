// POC 1: the block calls the custom Sling servlet HelloWorldFragmentServlet
// on the Content Fragment: GET <cf-path>.hello.json
import { aemHost, aemFetchOptions, readCfPath } from '../../scripts/aem-host.js';

export default async function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-${cols.length}-cols`);

  // setup image columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          // picture is only content in column
          picWrapper.classList.add('columns-img-col');
        }
      }
    });
  });

  // 1. Find the Content Fragment path the author picked (model field "cfPath").
  const cfPath = readCfPath(block);
  if (!cfPath) return;

  try {
    // 2. Call HelloWorldFragmentServlet: GET <cf-path>.hello.json
    const url = `${aemHost()}${cfPath}.hello.json`;
    const resp = await fetch(url, aemFetchOptions());
    if (!resp.ok) {
      throw new Error(`Failed to load Content Fragment ${cfPath} (${resp.status})`);
    }

    // 3. Response: { fragmentPath, title, message, elements: { name: value } }
    const json = await resp.json();
    const elements = json.elements || {};
    const text = elements.testFieldLabel || json.title || json.message;
    if (!text) return;

    // 4. Render it into the first column.
    const targetCol = block.querySelector(':scope > div > div') || block;
    const cfWrapper = document.createElement('div');
    cfWrapper.className = 'columns-cf';
    const textEl = document.createElement('p');
    textEl.textContent = text;
    cfWrapper.append(textEl);
    targetCol.append(cfWrapper);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Columns CF render error:', error);
  }
}
