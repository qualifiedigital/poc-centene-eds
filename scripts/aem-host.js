// Where the EDS blocks fetch AEM data from (servlet or Content Fragment APIs).

// AEM publish instance used by aem.page / aem.live.
const AEM_PUBLISH_HOST = 'https://publish-p105570-e988731.adobeaemcloud.com';
// Local AEM SDK publish, used when the page runs on the local dev server (aem up).
const AEM_LOCAL_PUBLISH_HOST = 'http://localhost:4503';

/** True when the page itself is served by AEM (Universal Editor on author). */
export function isAemOrigin() {
  return window.location.hostname.endsWith('.adobeaemcloud.com');
}

/** Base URL of the AEM instance to call. */
export function aemHost() {
  if (isAemOrigin()) return window.location.origin;
  if (window.location.hostname === 'localhost') return AEM_LOCAL_PUBLISH_HOST;
  return AEM_PUBLISH_HOST;
}

/** fetch() options: send the author login cookie only when same-origin on AEM. */
export function aemFetchOptions() {
  return {
    credentials: isAemOrigin() ? 'include' : 'omit',
    headers: { Accept: 'application/json' },
  };
}

/**
 * Finds the Content Fragment path an author picked in a block (a link or plain text
 * starting with /content/dam/), hides the paragraph that only carried it, and returns
 * the repository path without host or extension. Returns null when there is none.
 */
export function readCfPath(block) {
  const cfLink = block.querySelector('a[href*="/content/dam/"]');
  const rawPath = block.dataset.cfPath
    || cfLink?.getAttribute('href')
    || [...block.querySelectorAll('p, div')]
      .map((el) => el.textContent?.trim())
      .find((txt) => txt && txt.startsWith('/content/dam/'));
  if (!rawPath) return null;

  const pathHolder = cfLink?.closest('p');
  if (pathHolder && pathHolder.textContent.trim() === cfLink.textContent.trim()) {
    pathHolder.hidden = true;
  }

  return new URL(rawPath, window.location.origin).pathname.replace(/\.(html|json)$/, '');
}
