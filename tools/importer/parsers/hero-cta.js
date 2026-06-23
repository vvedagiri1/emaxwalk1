/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-cta.
 * Base block: hero (1 column, exactly 3 rows: name / image / text).
 * Source: https://wknd.site/us/en.html (AEM Core Components .cmp-teaser--hero.cmp-teaser--imagebottom)
 * Model (_hero-cta.json): hero-cta { image (reference), imageAlt (collapsed -> img alt), text (richtext) }.
 * Generated for xwalk project — field hints required. There must never be more than 3 rows.
 */
export default function parse(element, { document }) {
  const teaser = element.querySelector('.cmp-teaser') || element;

  // --- Row 2: image (background) ---
  const img = teaser.querySelector('.cmp-teaser__image img, img');

  // --- Row 3: text (richtext): title + description + CTA ---
  const title = teaser.querySelector('.cmp-teaser__title, h1, h2, h3');
  const description = teaser.querySelector('.cmp-teaser__description, p');
  const cta = teaser.querySelector('.cmp-teaser__action-link, .cmp-teaser__action-container a, a');

  // Empty-block guard.
  if (!img && !title && !description) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const cells = [];

  // Row 2 — single image cell.
  const imageCell = document.createDocumentFragment();
  if (img) {
    imageCell.appendChild(document.createComment(' field:image '));
    imageCell.appendChild(img);
    // imageAlt is a collapsed field (Alt) — carried on the img alt attribute, no hint.
  }
  cells.push([imageCell]);

  // Row 3 — single text cell (heading + description + CTA).
  const textCell = document.createDocumentFragment();
  textCell.appendChild(document.createComment(' field:text '));
  if (title) {
    const heading = document.createElement('h2');
    heading.textContent = title.textContent.trim();
    textCell.appendChild(heading);
  }
  if (description) {
    const p = document.createElement('p');
    p.textContent = description.textContent.trim();
    textCell.appendChild(p);
  }
  if (cta) {
    cta.textContent = cta.textContent.trim();
    textCell.appendChild(cta);
  }
  cells.push([textCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-cta', cells });
  element.replaceWith(block);
}
