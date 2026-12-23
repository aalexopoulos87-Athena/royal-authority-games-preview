# Changelog

## 2026-12-23 — Mobile hero stacks art above copy; homepage pillars removed

- On phones narrower than 768px, the homepage hero shows the full flipped tatami illustration edge-to-edge, with the headline, body copy, and buttons stacked cleanly underneath on the cream ground.
- Tablet and desktop keep the existing side-by-side hero: uncropped flipped artwork on the left and writing on the right.
- The three homepage pillars under the brand strip (Licensor-ready, Fan-first design, In development) are removed so the scrolling brand banner leads cleanly into the featured slate.
- CSS cache version bumped to `20261223d`.

## 2026-12-23 — Responsive hero placement and homepage-only brand strip

- Homepage hero keeps the full flipped tatami illustration on the left and the copy on the right at every width, including tablet and mobile portrait. Artwork stays uncropped; type, padding, and buttons scale fluidly so the copy stays readable without covering the characters.
- Illustrated game cards use a 16:9 frame so the key art is shown in full. Other left-art / right-text blocks keep that placement on narrower screens.
- The scrolling “Brands our team have worked with” strip remains on the homepage only and is removed from every other HTML page.
- CSS cache version bumped to `20261223c`.

## 2026-12-23 — Homepage hero, brands heading, Events nav, About strip

- Homepage hero: the tatami illustration is flipped so the full scene stays visible on the left, with a right-edge fade into the washi ground; headline and CTAs sit on the right. Narrower screens stack the full illustration above the copy.
- Brands strip heading now reads “Brands our team have worked with”.
- Events and News are hidden from the header and footer navigation. In-page links, buttons, and the homepage news preview that led to those pages are removed.
- About page no longer shows the scrolling brand strip; the studio intro follows the page hero.
- CSS cache version bumped to `20261223b`.

## 2026-12-06 — Partner strip relabeled as past collaborators

- Relabeled the scrolling studio-name strip on every public page as “Brands we've worked with” (visible eyebrow, aria-label, and visually hidden name list).
- Kept all eleven names and logo files. Dropped the “in this draft” and missing-logo wording from the hidden text.
- CSS cache version bumped to `20261206a`.

## 2026-11-29 — Partner strip

- Added a thin scrolling partner strip at the top of every public page (Home, Games, Events, About, Partners, News, Contact, 404).
- Did not add a larger homepage partnerships section.
- Ten partners use official logo files downloaded from Wikimedia Commons, recolored to navy `#10153D` on a washi `#F6F0E4` band. Toys is a navy text wordmark because no official logo could be identified.
- Sources for each file are listed in `assets/partners/SOURCES.md`.
- CSS cache version bumped to `20261129b`.

## 2026-11-29 — Partner strip moved under the hero

- Moved the thin partner strip from above the site header so it sits directly under the first hero/banner on each page.
- Homepage: immediately below the tatami hero image, before the hero kickers.
- About, Contact, Events, Games, News, Partners: immediately below each page-hero banner.
- 404: no hero/banner, so the strip sits immediately below the site header.
- Look, logos, loop, hover pause, fades, and reduced-motion are unchanged. CSS cache version is still `20261129b`.
