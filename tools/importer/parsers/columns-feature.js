/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-feature.
 * Base block: columns (2 columns / 1 content row).
 * Source: https://wknd.site/us/en.html (AEM Core Components .cmp-teaser--featured)
 * Model (_columns-feature.json): columns block — per field-hinting rules, Columns blocks
 * do NOT use field:* comments; cells contain default content only.
 * Layout: cell 1 = text column (pretitle + heading + description + CTA), cell 2 = image.
 */
export default function parse(element, { document }) {
  const teaser = element.querySelector('.cmp-teaser') || element;

  // --- Text column: pretitle, title, description, CTA ---
  const pretitle = teaser.querySelector('.cmp-teaser__pretitle');
  const title = teaser.querySelector('.cmp-teaser__title, h1, h2, h3');
  const description = teaser.querySelector('.cmp-teaser__description');
  const cta = teaser.querySelector('.cmp-teaser__action-link, .cmp-teaser__action-container a');

  const textCell = [];
  if (pretitle) {
    const p = document.createElement('p');
    p.textContent = pretitle.textContent.trim();
    textCell.push(p);
  }
  if (title) {
    const heading = document.createElement('h2');
    heading.textContent = title.textContent.trim();
    textCell.push(heading);
  }
  if (description) {
    const p = document.createElement('p');
    p.textContent = description.textContent.trim();
    textCell.push(p);
  }
  if (cta) {
    cta.textContent = cta.textContent.trim();
    textCell.push(cta);
  }

  // --- Image column ---
  const img = teaser.querySelector('.cmp-teaser__image img, img');
  const imageCell = [];
  if (img) imageCell.push(img);

  // Empty-block guard.
  if (textCell.length === 0 && imageCell.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Columns block: single content row, two columns (no field hints).
  const cells = [[textCell, imageCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
