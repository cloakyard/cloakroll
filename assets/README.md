# CloakRoll artwork

These assets are original, local artwork. The scenic images are visibly illustrated sample
media for the mock library, not user photographs or evidence of device imports.

## App icon

A single negative frame holds an apricot sun and violet mountains. Perforations expose the neutral Air background. The near ridge uses the native `AppAccent` in each appearance. Edit the film stock, sky, sun, mountains, frosted foreground and keyline in the [Icon Composer document](icon/CloakRoll.icon/).

`apps/macos/project.yml` includes the document as a target resource and selects `CloakRoll` as the app icon. Xcode compiles the native appearances and the legacy ICNS fallback into the application bundle.

Select **Xcode 27** for generation and builds. From the repository root:

```sh
swift apps/macos/scripts/generate_app_icon.swift
```

The generator locates Icon Composer through `xcode-select` and pins design generation 27.
It exports six 512-pixel appearance previews—Default, Dark, Clear Light/Dark and Tinted
Light/Dark—plus Default previews at 16, 32, 64 and 128 pixels into `assets/icon/Previews`.
Default and Dark About artwork is generated at 256 and 512 pixels in `AboutAppIcon.imageset`.
All exports are staged and validated before replacing committed outputs. Do not edit these
PNGs by hand; regeneration updates previews and About artwork, while the app build compiles
the canonical layered icon directly.

From `apps/macos`, regenerate and build the project:

```sh
GIT_CONFIG_COUNT=0 xcodegen generate
GIT_CONFIG_COUNT=0 xcodebuild -project CloakRoll.xcodeproj -scheme CloakRoll -destination 'platform=macOS,arch=arm64' -configuration Debug -derivedDataPath build/Verify build
```

Inspect the six macOS appearances and the small-size previews after artwork changes. Xcode produces the compiled appearance stacks and ICNS fallback for the application's minimum deployment target.

The [December 2026 verification record](../docs/air/evidence/app-icons-2026-12-01/receipt.json) lists the checked web, social and native appearances.

## Illustrated mock library

The source for all twelve sample illustrations is
`apps/macos/scripts/generate_sample_art.swift`. It uses only AppKit paths, shapes and gradients;
there are no downloads, photographs, third-party artwork, or random inputs.

```sh
swift apps/macos/scripts/generate_sample_art.swift
```

The generator creates `Sample0` through `Sample11` image sets, each with a 640 × 480 PNG. They
depict alpine dawn, a coastal sailboat, flowers, a café still life, an arched courtyard, an island,
a resting puppy, an evening city, desert night, citrus, a green valley and a canyon.
SwiftUI previews and the explicit mock catalog can reuse
these image names without USB I/O or full-resolution originals. A sample illustration does not
represent an actual asset's metadata, transfer size or backup state.


## Air installer and README captures

The Air installer uses a light neutral background, native type, a directional arrow and Finder’s app and Applications icons. The header pairs the canonical Cloakyard mark with its name. The draggable app and the mounted volume use CloakRoll’s own icon. The plain-text Install Guide displays a graphite question mark on the shared [folded-paper help icon](../apps/macos/scripts/dmg/install-guide.svg). The editable AppKit source is `apps/macos/scripts/dmg/background.swift`. Its export is `assets/dmg/background.png` (1520×1140 pixels at 144 dpi on a 760×570-point canvas). See the [Mac release guide](../docs/MAC-RELEASE.md) for the original mark, regeneration commands and mounted checks.

`assets/screenshots/library-light.png` and `library-dark.png` show the current native app
with its illustrated sample library. Capture a Debug build at 1100 × 740 points using
`--sample -browsing.thumbnailSize medium` and either `--verify-light-appearance` or
`--verify-dark-appearance`. This 1,200-item fixture keeps the capture independent of
personal media and connected devices.

The website selects `cloakroll-mark-light.svg` and `cloakroll-mark-dark.svg` from `apps/site/public` with a native `picture` element. The adaptive `cloakroll-mark.svg` is the circular SVG favicon. `cloakroll.svg` is the square launcher. Run `node scripts/render-web-icons.mjs` from the repository root to regenerate the circular favicon PNG and the square touch icon. It uses the Chrome and Puppeteer configuration documented for [social previews](../docs/air/social-previews.md). The OG renderer uses the light circular source and the built landing filmstrip.

The sidebar uses 44- and 88-pixel renditions of the 44-point product icon for standard and Retina displays. Regenerate its light and dark artwork from the repository root with `apps/macos/scripts/export-sidebar-icon.sh assets/icon/CloakRoll.icon`. The exporter downsamples a 1024-pixel Icon Composer render of each appearance.
