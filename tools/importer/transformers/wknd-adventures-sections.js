/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Adventures section breaks and section metadata.
 *
 * Derives section structure from payload.template.sections. For each section
 * (processed in reverse DOM order):
 *   - inserts an <hr> section break before the section element when it is not
 *     the first section and there is content before it;
 *   - inserts a Section Metadata block after the section element when the
 *     section has a `style` defined.
 *
 * Selectors come from payload.template.sections (which were captured from the
 * DOM during page analysis), not guessed.
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) {
      return;
    }

    const doc = element.ownerDocument;

    // Process in reverse order so earlier insertions do not shift the
    // positions of sections we have not handled yet.
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section || !section.selector) {
        // eslint-disable-next-line no-continue
        continue;
      }

      const sectionEl = element.querySelector(section.selector);
      if (!sectionEl) {
        // eslint-disable-next-line no-continue
        continue;
      }

      // Section Metadata block (only when a style is defined for the section).
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        if (sectionEl.parentNode) {
          sectionEl.parentNode.insertBefore(metaBlock, sectionEl.nextSibling);
        }
      }

      // Section break: <hr> before every non-first section that has prior content.
      if (i > 0 && sectionEl.parentNode && sectionEl.previousElementSibling) {
        const hr = doc.createElement('hr');
        sectionEl.parentNode.insertBefore(hr, sectionEl);
      }
    }
  }
}
