// POC 2: the block reads the Content Fragment straight from AEM's Assets HTTP API,
// with no custom servlet in between: GET /api/assets/<path under /content/dam>.json
import { aemHost, aemFetchOptions, readCfPath } from '../../scripts/aem-host.js';

/** Value of one Content Fragment element from the Assets HTTP API response. */
function elementValue(elements, name) {
  const element = elements?.[name];
  if (element == null) return '';
  return typeof element === 'string' ? element : element.value ?? '';
}

export default async function decorate(block) {
  const cfPath = readCfPath(block);
  if (!cfPath) return;

  try {
    const apiPath = cfPath.replace(/^\/content\/dam/, '/api/assets');
    const resp = await fetch(`${aemHost()}${apiPath}.json`, aemFetchOptions());
    if (!resp.ok) {
      throw new Error(`Failed to load Content Fragment ${cfPath} (${resp.status})`);
    }

    // Response: { properties: { title, elements: { <name>: { value, ... } } } }
    const json = await resp.json();
    const elements = json?.properties?.elements;
    const title = elementValue(elements, 'title') || elementValue(elements, 'testFieldLabel');
    const message = elementValue(elements, 'message');
    if (!title && !message) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'cf-direct-content';
    if (title) {
      const heading = document.createElement('h2');
      heading.textContent = title;
      wrapper.append(heading);
    }
    if (message) {
      // Rich text authored in our own AEM; parsed so any <script> in it never runs.
      const doc = new DOMParser().parseFromString(message, 'text/html');
      const body = document.createElement('div');
      body.className = 'cf-direct-message';
      body.append(...doc.body.childNodes);
      wrapper.append(body);
    }
    block.append(wrapper);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('cf-direct render error:', error);
  }
}
