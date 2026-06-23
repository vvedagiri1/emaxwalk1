/* eslint-disable */
/* global WebImporter */
/**
 * Parser for carousel-hero.
 * Base block: carousel (container block — one row per slide, 2 cells per row).
 * Source: https://wknd.site/us/en.html (AEM Core Components .cmp-carousel--hero)
 * Model (_carousel-hero.json): carousel-hero-item { media_image (reference), media_imageAlt (collapsed -> img alt), content_text (richtext) }
 * Generated for xwalk project — field hints required.
 */
export default function parse(element, { document }) {
  // Each carousel slide is a .cmp-carousel__item containing a .cmp-teaser--hero
  const slides = element.querySelectorAll('.cmp-carousel__item');

  const cells = [];

  slides.forEach((slide) => {
    const teaser = slide.querySelector('.cmp-teaser');
    if (!teaser) return;

    // --- Cell 1: media_image (image) ---
    const img = teaser.querySelector('.cmp-teaser__image img, img');

    const imageCell = document.createDocumentFragment();
    if (img) {
      imageCell.appendChild(document.createComment(' field:media_image '));
      imageCell.appendChild(img);
      // media_imageAlt is a collapsed field (Alt) — it lives on the img alt attribute, no hint.
    }

    // --- Cell 2: content_text (richtext): title + description + CTA ---
    const title = teaser.querySelector('.cmp-teaser__title, h1, h2, h3');
    const description = teaser.querySelector('.cmp-teaser__description, p');
    const cta = teaser.querySelector('.cmp-teaser__action-link, .cmp-teaser__action-container a, a');

    const contentCell = document.createDocumentFragment();
    contentCell.appendChild(document.createComment(' field:content_text '));
    if (title) {
      // Normalise the heading text (Core Components pads it with whitespace).
      const heading = document.createElement('h2');
      heading.textContent = title.textContent.trim();
      contentCell.appendChild(heading);
    }
    if (description) {
      const p = document.createElement('p');
      p.textContent = description.textContent.trim();
      contentCell.appendChild(p);
    }
    if (cta) {
      cta.textContent = cta.textContent.trim();
      contentCell.appendChild(cta);
    }

    cells.push([imageCell, contentCell]);
  });

  // Empty-block guard: no slides extracted.
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-hero', cells });
  element.replaceWith(block);
}
