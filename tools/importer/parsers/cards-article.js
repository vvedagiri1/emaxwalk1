/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-article.
 * Base block: cards (container block — one row per card, 2 cells per row).
 * Source: https://wknd.site/us/en.html (AEM Core Components .image-list / ul.cmp-image-list)
 * Used by TWO sections (Recent Articles + Adventures) — same DOM structure in both.
 * Model (_cards-article.json): card { image (reference), text (richtext) }.
 * media_imageAlt is collapsed onto the img alt attribute (no hint).
 * Generated for xwalk project — field hints required.
 */
export default function parse(element, { document }) {
  // Each card is a li.cmp-image-list__item
  const items = element.querySelectorAll('.cmp-image-list__item, li');

  const cells = [];

  items.forEach((item) => {
    // --- Cell 1: image ---
    const img = item.querySelector('.cmp-image-list__item-image img, .cmp-image img, img');

    const imageCell = document.createDocumentFragment();
    if (img) {
      imageCell.appendChild(document.createComment(' field:image '));
      imageCell.appendChild(img);
    }

    // --- Cell 2: text (richtext): linked title + description ---
    const titleLink = item.querySelector('.cmp-image-list__item-title-link');
    const titleText = item.querySelector('.cmp-image-list__item-title');
    const description = item.querySelector('.cmp-image-list__item-description');

    const textCell = document.createDocumentFragment();
    textCell.appendChild(document.createComment(' field:text '));
    if (titleLink || titleText) {
      const heading = document.createElement('h3');
      const label = (titleText || titleLink).textContent.trim();
      const href = titleLink ? titleLink.getAttribute('href') : null;
      if (href) {
        const a = document.createElement('a');
        a.setAttribute('href', href);
        a.textContent = label;
        heading.appendChild(a);
      } else {
        heading.textContent = label;
      }
      textCell.appendChild(heading);
    }
    if (description) {
      const p = document.createElement('p');
      p.textContent = description.textContent.trim();
      textCell.appendChild(p);
    }

    // Only add a row if the card has content (skip empty cells safely).
    if (img || titleLink || titleText || description) {
      cells.push([imageCell, textCell]);
    }
  });

  // Empty-block guard.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
