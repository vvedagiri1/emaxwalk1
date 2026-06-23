/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Adventures site-wide cleanup.
 *
 * Removes non-authorable site shell/chrome from the AEM Core Components
 * (Sites WCM) markup so the import contains only page-level authorable
 * content from the <main> content landmarks.
 *
 * All selectors below were verified against migration-work/cleaned.html.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Adobe ID syncing iframe (demdex). Non-authorable tracking element.
    // Found: <iframe id="destination_publishing_iframe_wkndsite_0" ...>
    WebImporter.DOMUtils.remove(element, ['iframe']);
  }

  if (hookName === TransformHook.afterTransform) {
    // --- Non-authorable global chrome (header/footer experience fragments) ---
    // The header experience fragment wraps language navigation, main
    // navigation and the search widget; removing it removes all of those.
    // Found: <header class="experiencefragment cmp-experiencefragment--header">
    // Found: <footer class="experiencefragment cmp-experiencefragment--footer">
    WebImporter.DOMUtils.remove(element, [
      'header.cmp-experiencefragment--header',
      'footer.cmp-experiencefragment--footer',
    ]);

    // --- Mobile navigation chrome (rendered after the footer) ---
    // Found: <div id="toggleNav"> and <div id="mobileNav" class="cmp-navigation--mobile">
    WebImporter.DOMUtils.remove(element, [
      '#toggleNav',
      '#mobileNav',
    ]);

    // --- Defensive: any residual navigation / search / language nav widgets ---
    // (header XF removal covers these, but guard against shell content that may
    //  appear outside the XF on other pages of the same site)
    // Found classes: cmp-languagenavigation, cmp-navigation, cmp-search
    WebImporter.DOMUtils.remove(element, [
      '.cmp-search',
      '.cmp-languagenavigation',
    ]);

    // --- Safe non-content element removal ---
    WebImporter.DOMUtils.remove(element, [
      'iframe',
      'noscript',
      'link',
      'style',
      'script',
    ]);

    // --- Attribute cleanup: strip Core Component data-layer / accessibility hooks ---
    // Found on <body>: data-cmp-data-layer-enabled, data-cmp-data-layer-name,
    // data-cmp-link-accessibility-enabled, data-cmp-link-accessibility-text
    element.querySelectorAll('[data-cmp-data-layer-enabled], [data-cmp-data-layer-name], [data-cmp-link-accessibility-enabled], [data-cmp-link-accessibility-text]').forEach((el) => {
      el.removeAttribute('data-cmp-data-layer-enabled');
      el.removeAttribute('data-cmp-data-layer-name');
      el.removeAttribute('data-cmp-link-accessibility-enabled');
      el.removeAttribute('data-cmp-link-accessibility-text');
    });
  }
}
