/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import carouselHeroParser from './parsers/carousel-hero.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import cardsArticleParser from './parsers/cards-article.js';
import heroCtaParser from './parsers/hero-cta.js';

// TRANSFORMER IMPORTS
import cleanupTransformer from './transformers/wknd-adventures-cleanup.js';
import sectionsTransformer from './transformers/wknd-adventures-sections.js';

// PARSER REGISTRY
const parsers = {
  'carousel-hero': carouselHeroParser,
  'columns-feature': columnsFeatureParser,
  'cards-article': cardsArticleParser,
  'hero-cta': heroCtaParser,
};

// PAGE TEMPLATE CONFIGURATION - Embedded from page-templates.json
const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'WKND Adventures & Travel homepage (AEM Core Components): hero carousel, featured-article teaser, recent-articles image list, climbing teaser, and adventures image list.',
  urls: ['https://wknd.site/us/en.html'],
  blocks: [
    {
      name: 'carousel-hero',
      instances: ['main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.carousel.cmp-carousel--hero'],
    },
    {
      name: 'columns-feature',
      instances: ['main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--featured'],
    },
    {
      name: 'cards-article',
      instances: [
        'main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.image-list.list',
        'main.cmp-layout-container--fixed:nth-of-type(2) > div.cmp-container > div.aem-Grid > div.image-list.list',
      ],
    },
    {
      name: 'hero-cta',
      instances: ['main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--hero.cmp-teaser--imagebottom'],
    },
  ],
  sections: [
    {
      id: 'rc2',
      name: 'Hero carousel',
      selector: 'main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.carousel.cmp-carousel--hero',
      style: null,
      blocks: ['carousel-hero'],
      defaultContent: [],
    },
    {
      id: 'rc3',
      name: 'Featured Article',
      selector: 'main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--featured',
      style: null,
      blocks: ['columns-feature'],
      defaultContent: [],
    },
    {
      id: 'rc5',
      name: 'Recent Articles',
      selector: 'main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.image-list.list',
      style: null,
      blocks: ['cards-article'],
      defaultContent: [
        'main.cmp-layout-container--fixed:nth-of-type(1) div.title.cmp-title--underline:nth-of-type(2)',
        'main.cmp-layout-container--fixed:nth-of-type(1) div.button.cmp-button--primary',
        'main.cmp-layout-container--fixed:nth-of-type(1) div.title.cmp-title--underline:nth-of-type(6)',
      ],
    },
    {
      id: 'rc9',
      name: 'Climbing New Zealand',
      selector: 'main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--hero.cmp-teaser--imagebottom',
      style: null,
      blocks: ['hero-cta'],
      defaultContent: [],
    },
    {
      id: 'rc11',
      name: 'Adventures',
      selector: 'main.cmp-layout-container--fixed:nth-of-type(2) > div.cmp-container > div.aem-Grid > div.image-list.list',
      style: null,
      blocks: ['cards-article'],
      defaultContent: [
        'main.cmp-layout-container--fixed:nth-of-type(2) div.title',
        'main.cmp-layout-container--fixed:nth-of-type(2) div.button.cmp-button--primary',
      ],
    },
  ],
};

// TRANSFORMER REGISTRY - cleanup first, sections after
const transformers = [
  cleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [sectionsTransformer] : []),
];

function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;

    const main = document.body;

    // 1. beforeTransform
    executeTransformers('beforeTransform', main, payload);

    // 2. Find blocks
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    // 3. Parse each block
    pageBlocks.forEach((block) => {
      if (!block.element.parentNode) return;
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    // 4. afterTransform (cleanup + section breaks/metadata)
    executeTransformers('afterTransform', main, payload);

    // 5. WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 6. Sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index',
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
