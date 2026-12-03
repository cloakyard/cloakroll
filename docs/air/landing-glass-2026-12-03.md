# CloakRoll glass landing review

3 December 2026 · Air 1.8.9 · Public website

Five illustrated exposures assemble into continuous violet film beside the real download action. The first uses the actual exposure layers from `apps/site/public/cloakroll-mark.svg`, with the apricot sun, distant violet ridge and frosted foreground ridge. The other four retain the coast, flowers, city and forest. The skin and sprocket openings come from the original cast film used by Cloakyard.

At `#live-photo` the same landscape returns once as a HEIC still and three times in a short MOV strip. Both accompany the same frosted folder. Each file settles independently as the artwork enters view. The website retains the actual native library screenshot, local USB privacy explanation, installation guide and public beta link. The release lists the DMG and checksums, Apple silicon/macOS 26 minimum and ad hoc signing status. [Public beta release](https://github.com/cloakyard/cloakroll/releases/tag/v0.1.0-beta.20261201.1)

![Official mark beside the actual phone hero and scroll artwork in light and dark](evidence/landing-glass-2026-12-03/motifs.webp)

## Browser checks

- Chromium and WebKit each passed 28 viewport/theme/type-size layouts. The hero action stayed in the opening at all seven sizes. Five hero scenes, one branded HEIC and all three branded MOV exposures were present. The chapter labels survived 200% text, and the page stayed within the viewport.
- Actual scrolling at 390×844 and 1280×720 moved the still approximately −12→−6→0px, with the MOV following from +12→+10→+5→0px. At 98% entry the two pieces settled. Reversing to 50% entry kept both in place. Cold chapter links showed the grouped result immediately.
- Checked keyboard/touch download navigation, direct links, JavaScript disabled, reduced motion, Save-Data, constrained memory and Chromium forced colors. These chapter checks recorded no foreign requests or JavaScript exceptions.
- The visible-link suite passed 312 layout/state and 108 keyboard checks. The held native screenshot reserved 229px before and after decoding in each theme at 390px. The worker dry run completed locally.
- Reproduce with `npm --prefix apps/site run verify`, `npm --prefix apps/site run check:worker`, `node scripts/test-air-preview.mjs` and `node scripts/test-air-links.mjs`. Set `SITE_URL` to the production preview and provide `PUPPETEER_MODULE` when Puppeteer lives outside the checkout. The production verifier checks the shared landscape source across all five uses and every internal asset and anchor.

[Seven-size audit and measured chapter states](evidence/landing-glass-2026-12-03/checks.json) · [Phone and laptop opening screenshots](evidence/landing-glass-2026-12-03/opening.webp)

## Delivery

The original cast film and folder WebPs total 43,556 bytes. The film is reused across the hero and chapter. The 8,465-byte adaptive exposure comes from the local official icon during the build and retains its violet and apricot pigments. The built homepage and its directly linked JS/CSS totaled 19,507 gzip bytes before the rollout and 21,800 after, measured separately from artwork and the existing native screenshot.

The 1200×630 social PNG uses a reduced-motion capture of the actual hero. A second render produced the same SHA-256 digest. Home, privacy and 404 HTML point to the same content-versioned URL. Run `node docs/air/check-social.mjs`, `node scripts/check-air-design.mjs` and `node scripts/check-air-portability.mjs` for the static delivery checks.

This audit covers the product website in desktop browsers with responsive and input emulation. Native macOS workflows, a physical phone and installation were outside this website change.
