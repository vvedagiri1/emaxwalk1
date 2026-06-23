/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Trendsetters site-wide cleanup.
 * Removes non-authorable site shell (Astro-generated navbar/footer, skip link,
 * breadcrumbs) and decorative inline base64 SVG icons.
 * All selectors verified against migration-work/cleaned.html.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Decorative inline SVG icons are base64 data-URIs used as nav carets, logo
    // marks, social icons, FAQ +/- glyphs, button arrows, and breadcrumb chevrons.
    // Found in cleaned.html, e.g. <img src="data:image/svg+xml;base64,...">.
    // Remove before block parsing so parsers don't extract them into block cells.
    element.querySelectorAll('img[src^="data:image/svg+xml"]').forEach((img) => img.remove());
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable site chrome (auto-populated header/footer + skip link).
    // Found in cleaned.html:
    //   <a href="#main-content" class="skip-link">  (skip-to-content)
    //   <div class="navbar"> ... </div>              (Astro auto header/nav)
    //   <footer class="footer inverse-footer"> ...    (Astro auto footer)
    WebImporter.DOMUtils.remove(element, [
      '.skip-link',
      'div.navbar',
      'footer',
    ]);

    // Breadcrumbs inside the featured-story section are non-authorable navigation.
    // Found in cleaned.html: <div class="breadcrumbs"> Home > Case studies </div>
    WebImporter.DOMUtils.remove(element, ['.breadcrumbs']);
  }
}
