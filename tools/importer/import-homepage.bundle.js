/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/carousel-hero.js
  function parse(element, { document }) {
    const slides = element.querySelectorAll(".cmp-carousel__item");
    const cells = [];
    slides.forEach((slide) => {
      const teaser = slide.querySelector(".cmp-teaser");
      if (!teaser) return;
      const img = teaser.querySelector(".cmp-teaser__image img, img");
      const imageCell = document.createDocumentFragment();
      if (img) {
        imageCell.appendChild(document.createComment(" field:media_image "));
        imageCell.appendChild(img);
      }
      const title = teaser.querySelector(".cmp-teaser__title, h1, h2, h3");
      const description = teaser.querySelector(".cmp-teaser__description, p");
      const cta = teaser.querySelector(".cmp-teaser__action-link, .cmp-teaser__action-container a, a");
      const contentCell = document.createDocumentFragment();
      contentCell.appendChild(document.createComment(" field:content_text "));
      if (title) {
        const heading = document.createElement("h2");
        heading.textContent = title.textContent.trim();
        contentCell.appendChild(heading);
      }
      if (description) {
        const p = document.createElement("p");
        p.textContent = description.textContent.trim();
        contentCell.appendChild(p);
      }
      if (cta) {
        cta.textContent = cta.textContent.trim();
        contentCell.appendChild(cta);
      }
      cells.push([imageCell, contentCell]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-hero", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse2(element, { document }) {
    const teaser = element.querySelector(".cmp-teaser") || element;
    const pretitle = teaser.querySelector(".cmp-teaser__pretitle");
    const title = teaser.querySelector(".cmp-teaser__title, h1, h2, h3");
    const description = teaser.querySelector(".cmp-teaser__description");
    const cta = teaser.querySelector(".cmp-teaser__action-link, .cmp-teaser__action-container a");
    const textCell = [];
    if (pretitle) {
      const p = document.createElement("p");
      p.textContent = pretitle.textContent.trim();
      textCell.push(p);
    }
    if (title) {
      const heading = document.createElement("h2");
      heading.textContent = title.textContent.trim();
      textCell.push(heading);
    }
    if (description) {
      const p = document.createElement("p");
      p.textContent = description.textContent.trim();
      textCell.push(p);
    }
    if (cta) {
      cta.textContent = cta.textContent.trim();
      textCell.push(cta);
    }
    const img = teaser.querySelector(".cmp-teaser__image img, img");
    const imageCell = [];
    if (img) imageCell.push(img);
    if (textCell.length === 0 && imageCell.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [[textCell, imageCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse3(element, { document }) {
    const items = element.querySelectorAll(".cmp-image-list__item, li");
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(".cmp-image-list__item-image img, .cmp-image img, img");
      const imageCell = document.createDocumentFragment();
      if (img) {
        imageCell.appendChild(document.createComment(" field:image "));
        imageCell.appendChild(img);
      }
      const titleLink = item.querySelector(".cmp-image-list__item-title-link");
      const titleText = item.querySelector(".cmp-image-list__item-title");
      const description = item.querySelector(".cmp-image-list__item-description");
      const textCell = document.createDocumentFragment();
      textCell.appendChild(document.createComment(" field:text "));
      if (titleLink || titleText) {
        const heading = document.createElement("h3");
        const label = (titleText || titleLink).textContent.trim();
        const href = titleLink ? titleLink.getAttribute("href") : null;
        if (href) {
          const a = document.createElement("a");
          a.setAttribute("href", href);
          a.textContent = label;
          heading.appendChild(a);
        } else {
          heading.textContent = label;
        }
        textCell.appendChild(heading);
      }
      if (description) {
        const p = document.createElement("p");
        p.textContent = description.textContent.trim();
        textCell.appendChild(p);
      }
      if (img || titleLink || titleText || description) {
        cells.push([imageCell, textCell]);
      }
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-cta.js
  function parse4(element, { document }) {
    const teaser = element.querySelector(".cmp-teaser") || element;
    const img = teaser.querySelector(".cmp-teaser__image img, img");
    const title = teaser.querySelector(".cmp-teaser__title, h1, h2, h3");
    const description = teaser.querySelector(".cmp-teaser__description, p");
    const cta = teaser.querySelector(".cmp-teaser__action-link, .cmp-teaser__action-container a, a");
    if (!img && !title && !description) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    const imageCell = document.createDocumentFragment();
    if (img) {
      imageCell.appendChild(document.createComment(" field:image "));
      imageCell.appendChild(img);
    }
    cells.push([imageCell]);
    const textCell = document.createDocumentFragment();
    textCell.appendChild(document.createComment(" field:text "));
    if (title) {
      const heading = document.createElement("h2");
      heading.textContent = title.textContent.trim();
      textCell.appendChild(heading);
    }
    if (description) {
      const p = document.createElement("p");
      p.textContent = description.textContent.trim();
      textCell.appendChild(p);
    }
    if (cta) {
      cta.textContent = cta.textContent.trim();
      textCell.appendChild(cta);
    }
    cells.push([textCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-cta", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-adventures-cleanup.js
  var TransformHook = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, ["iframe"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header.cmp-experiencefragment--header",
        "footer.cmp-experiencefragment--footer"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "#toggleNav",
        "#mobileNav"
      ]);
      WebImporter.DOMUtils.remove(element, [
        ".cmp-search",
        ".cmp-languagenavigation"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "iframe",
        "noscript",
        "link",
        "style",
        "script"
      ]);
      element.querySelectorAll("[data-cmp-data-layer-enabled], [data-cmp-data-layer-name], [data-cmp-link-accessibility-enabled], [data-cmp-link-accessibility-text]").forEach((el) => {
        el.removeAttribute("data-cmp-data-layer-enabled");
        el.removeAttribute("data-cmp-data-layer-name");
        el.removeAttribute("data-cmp-link-accessibility-enabled");
        el.removeAttribute("data-cmp-link-accessibility-text");
      });
    }
  }

  // tools/importer/transformers/wknd-adventures-sections.js
  var TransformHook2 = {
    beforeTransform: "beforeTransform",
    afterTransform: "afterTransform"
  };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const template = payload && payload.template;
      const sections = template && Array.isArray(template.sections) ? template.sections : [];
      if (sections.length < 2) {
        return;
      }
      const doc = element.ownerDocument;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (!section || !section.selector) {
          continue;
        }
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) {
          continue;
        }
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          if (sectionEl.parentNode) {
            sectionEl.parentNode.insertBefore(metaBlock, sectionEl.nextSibling);
          }
        }
        if (i > 0 && sectionEl.parentNode && sectionEl.previousElementSibling) {
          const hr = doc.createElement("hr");
          sectionEl.parentNode.insertBefore(hr, sectionEl);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "carousel-hero": parse,
    "columns-feature": parse2,
    "cards-article": parse3,
    "hero-cta": parse4
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "WKND Adventures & Travel homepage (AEM Core Components): hero carousel, featured-article teaser, recent-articles image list, climbing teaser, and adventures image list.",
    urls: ["https://wknd.site/us/en.html"],
    blocks: [
      {
        name: "carousel-hero",
        instances: ["main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.carousel.cmp-carousel--hero"]
      },
      {
        name: "columns-feature",
        instances: ["main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--featured"]
      },
      {
        name: "cards-article",
        instances: [
          "main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.image-list.list",
          "main.cmp-layout-container--fixed:nth-of-type(2) > div.cmp-container > div.aem-Grid > div.image-list.list"
        ]
      },
      {
        name: "hero-cta",
        instances: ["main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--hero.cmp-teaser--imagebottom"]
      }
    ],
    sections: [
      {
        id: "rc2",
        name: "Hero carousel",
        selector: "main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.carousel.cmp-carousel--hero",
        style: null,
        blocks: ["carousel-hero"],
        defaultContent: []
      },
      {
        id: "rc3",
        name: "Featured Article",
        selector: "main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--featured",
        style: null,
        blocks: ["columns-feature"],
        defaultContent: []
      },
      {
        id: "rc5",
        name: "Recent Articles",
        selector: "main.cmp-layout-container--fixed:nth-of-type(1) > div.cmp-container > div.aem-Grid > div.image-list.list",
        style: null,
        blocks: ["cards-article"],
        defaultContent: [
          "main.cmp-layout-container--fixed:nth-of-type(1) div.title.cmp-title--underline:nth-of-type(2)",
          "main.cmp-layout-container--fixed:nth-of-type(1) div.button.cmp-button--primary",
          "main.cmp-layout-container--fixed:nth-of-type(1) div.title.cmp-title--underline:nth-of-type(6)"
        ]
      },
      {
        id: "rc9",
        name: "Climbing New Zealand",
        selector: "main.container.responsivegrid > div.cmp-container > div.aem-Grid > div.teaser.cmp-teaser--hero.cmp-teaser--imagebottom",
        style: null,
        blocks: ["hero-cta"],
        defaultContent: []
      },
      {
        id: "rc11",
        name: "Adventures",
        selector: "main.cmp-layout-container--fixed:nth-of-type(2) > div.cmp-container > div.aem-Grid > div.image-list.list",
        style: null,
        blocks: ["cards-article"],
        defaultContent: [
          "main.cmp-layout-container--fixed:nth-of-type(2) div.title",
          "main.cmp-layout-container--fixed:nth-of-type(2) div.button.cmp-button--primary"
        ]
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
