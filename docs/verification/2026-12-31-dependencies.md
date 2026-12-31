# CloakRoll dependency verification · 2026-12-31

## Dependencies and project skills

Astro 7.5.5 and Wrangler 4.177.0 were verified with a clean npm install. TypeScript remains at 6.0.3 because @astrojs/check 0.9.12 supports TypeScript 5 and 6. The production build, Worker dry run, Knip, Air 1.11.5 contract and portability checks passed. The package audit reported zero known vulnerabilities. The family check verified the installed skills, locked revisions and Claude Code links. The updated animation skills are `emil-design-eng` and `improve-animations`.

## Landing and recovery

The local production preview passed 120 home layouts and 48 secondary layouts in Chrome, including privacy and missing pages. The matrix covered 30 widths from 320 to 1920 pixels, light and dark appearances, and two text sizes. Screenshots were reviewed at 390, 1280 and 1440 pixels. Chrome and WebKit passed the menu and script-free recovery checks. These are browser simulations. Physical device testing remains separate.

## Feature checks

The site passed Live Photo selection, fixed HEIC sizing and script-free download checks. The macOS build, dependency check, lint, 84 core tests, 246 hosted tests and 5 release tooling tests passed. Sparkle is pinned to 2.11.2. Extracting the existing localized tooltip into a typed property resolved the Swift compiler timeout without altering its text. No native release was published.
