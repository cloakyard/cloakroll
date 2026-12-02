# Development

## Toolchain and layout

Development uses Xcode 27+ with Swift 6 language mode, an arm64-only app and macOS 26 deployment
target. Install XcodeGen and SwiftLint. `apps/macos/project.yml` is authoritative; regenerate the
ignored Xcode project after adding sources or changing configuration. GRDB 7.12.1 is the core's
only third-party Swift dependency, pinned in the package lockfile. The app embeds Sparkle 2.10.1,
pinned in the project spec; see [signed updates](UPDATES.md). CloakDrop is a read-only
architectural/design reference.

## Verification commands

From `apps/macos`:

```sh
GIT_CONFIG_COUNT=0 xcodegen generate
GIT_CONFIG_COUNT=0 xcodebuild -project CloakRoll.xcodeproj -scheme CloakRoll -destination 'platform=macOS,arch=arm64' -configuration Debug -derivedDataPath build/Verify build
swiftlint --strict
GIT_CONFIG_COUNT=0 xcodebuild -project CloakRoll.xcodeproj -scheme CloakRoll -destination 'platform=macOS,arch=arm64' -configuration Debug -derivedDataPath build/Verify test
```

From `apps/macos/Packages/CloakRollCore`:

```sh
GIT_CONFIG_COUNT=0 swift test
```

`GIT_CONFIG_COUNT=0` prevents inherited Git configuration from breaking SwiftPM. Keep actual exit
codes when recording results. The app treats first-party warnings as errors. Core tests use Swift
Testing and deterministic protocol-friendly fixtures without launching the app; hosted tests launch
an app with physical discovery disabled.

For compiler-backed unused-import analysis, retain the full log from a clean build. From
`apps/macos` (the audit build directory is disposable and separate from `build/Verify`):

```sh
GIT_CONFIG_COUNT=0 xcodebuild -project CloakRoll.xcodeproj -scheme CloakRoll -destination 'platform=macOS,arch=arm64' -configuration Debug -derivedDataPath build/CodeAudit clean build > build/code-audit-build.log 2>&1
swiftlint analyze --compiler-log-path build/code-audit-build.log --strict
```

The analyzer retains the public OSLog import used by the logging code. A deeper declaration audit can
add `--only-rule unused_declaration`; review its findings against tests, synthesized Codable
encoding and framework entry points before removing anything. In particular, constant identity
fields are part of durable hashes even when Swift source never reads them directly. See the
[3 November cleanup audit](verification/CODE-CLEANUP-2026-11-03.md) for the reviewed cases.

## Sample UI

The app now starts in live device-discovery mode. Use `--sample` for 1,200 illustrated sample items. This is a development preview, and
sample backup status never represents transferred files. Use the Debug **Development** menu to
switch between 20/1,200/100,000 items, no-device/restricted/disconnected states and static progress.
The same menu includes Compact Window (860-point width) and Standard Window for repeatable UI checks.
Sample media is generated locally from editable illustration code; no personal photos are used.

**Development → New Features · Generated Backups** opens a separate model with an isolated
temporary database and folder. It writes three generated illustrations, seeds a completed and
an unfinished backup, and lets you inspect Health, Continue, storage review and Saved Originals.
Preview Settings uses a simulated notification client: it never prompts macOS or sends a notice.
The window labels these limits. `--feature-preview` uses this environment for the main Debug
window as well. This exercises local software paths, not USB, removable-drive or OS-delivery acceptance.

Debug launch options:

```sh
open -n build/Verify/Build/Products/Debug/CloakRoll.app --args --sample --verify-light-appearance
open -n build/Verify/Build/Products/Debug/CloakRoll.app --args --sample --verify-dark-appearance
open -n build/Verify/Build/Products/Debug/CloakRoll.app --args --sample --verify-light-appearance --verify-increased-contrast
open -n build/Verify/Build/Products/Debug/CloakRoll.app --args --sample --verify-dark-appearance --verify-increased-contrast
open -n build/Verify/Build/Products/Debug/CloakRoll.app --args --empty
open -n build/Verify/Build/Products/Debug/CloakRoll.app --args --locked
open -n build/Verify/Build/Products/Debug/CloakRoll.app --args --sample-100k
```

Quit the app between appearance variants. These flags set an app-local AppKit appearance; they
do not change or fully simulate the system's accessibility preferences. Launch with `--sample`
alone to inspect the user's normal system appearance.

Check selection (click/⌘/⇧/⌘A), arrows, Space/⌘I info, search, sort, grouping, resizing,
sidebar focus, small-window layout, Settings, light and dark appearance. Keep screenshots and
timing evidence under `docs/verification`. Never commit personal media screenshots, filenames or device identifiers; record aggregate hardware evidence instead. SwiftUI previews cover empty, mixed, large,
restricted, disconnected and illustrative in-progress states.

View Options contains native Small/Medium/Large thumbnail-size choices alongside sort and group
menus. Settings and the View menu use the same choices. Medium is the first-launch fallback;
thumbnail size, sort and grouping are persisted locally. Settings reopens on General. Check all three
sizes at compact and standard widths, and relaunch after changing preferences. See
`verification/UI-PRESETS-PERFORMANCE.md` and `verification/PHASE-8.md` for recorded evidence.

The native menu bar exposes Find (⌘F), view choices, sidebar visibility, library/history navigation
and the app's contextual actions. Verify that ⌘A remains text selection while search has focus,
and that media actions are unavailable when viewing Backup History. The compact **Recent Backups**
sidebar row filters the current library; **Backup History** opens the separate saved-session list.

## Hardware gates and release limits

Phase 2 requires a physical iPhone: no-device, connect/trust, disconnect and reconnect. Later
phases additionally require original downloads, grouping checks and deliberate interruptions.
The checklist in `APPLE_APIS.md` records what mocks cannot prove. Never call a hardware gate
complete from compile-time probes or sample UI tests.

Local builds are sandboxed, hardened-runtime and ad-hoc signed. These checks do not establish
Developer ID signing, notarization, behavior on the minimum macOS 26 runtime, or release readiness. Do not
publish release claims until the corresponding Phase 10 checks are complete.

[RELEASE.md](RELEASE.md) consolidates current closeout gates and provides a read-only
Release-bundle checker and safe local ZIP packaging command. The app's
[privacy policy](PRIVACY.md) describes local data and the bundled privacy manifest.

Hosted AppModel tests use the scheme’s `CLOAKROLL_TESTING=1` environment to prevent the host app from starting hardware discovery; injected mock browsers drive their events. Core package tests remain headless.

After `xcodebuild test`, run the normal `xcodebuild ... build` command before manual device checks. Xcode temporarily signs hosted-test apps with additional test-service/file permissions; the normal build removes those additions. Verify actual entitlements with `codesign -d --entitlements -` on the app bundle.

## Thumbnail diagnostics

The Debug Development menu's **Log Thumbnail Metrics** action writes aggregate cache hits, loads,
queue depth, costs and decode counts to the `Thumbnails` OSLog category. DeviceCapture also logs
actual outstanding framework requests and high-water counts at bounded intervals. These logs
contain no filenames, device identifiers or image data. Read deltas before/after scrolling, Info
and reconnect; a cache hit is not a measured frame-rate improvement or verified backup.

Cache limits are separate from process RSS. Record both; displayed images, SwiftUI rendering,
ImageCaptureCore allocations and temporary buffers are not included in encoded/decoded cache
costs. The cache is disposable and stays inside the app's sandboxed Caches directory. Reconnect
reuse requires a unique complete-catalog metadata match and persistent device identity; prior
runtime namespaces are purged on startup. Hosted tests disable default disk caching.

## Persistent original-backup history

The persistence layer uses GRDB 7.12.1, pinned exactly with `Package.resolved`. Run `swift package resolve` from
the core package when setting up a new checkout; preserve the lockfile in commits. The app stores
its local SQLite database at `Application Support/CloakRoll/Backups.sqlite` inside the sandbox.
The database contains source metadata, device/destination references and local verification
evidence, not media bytes. Never commit a real database, its journal files or personal test media.

`BackupStore` owns asynchronous GRDB reads/writes. Its initializer creates missing parent folders,
opens and migrates off the main actor, then marks previously running sessions interrupted while
retaining verified records. Keep one application-owned instance per database URL and coalesce
concurrent opens; reopening during another instance's active run would interrupt its history.
Append migrations after `v3_session_asset_lookup`; do not edit an applied migration, reset a
schema on mismatch or replace an unreadable database with an empty one.

The complete original catalog is converted to `BackupCatalogIdentity` off the main actor.
`LibraryBackupPersistence` asks for device/destination-scoped candidates, rebases their proved
canonical matches to current runtime addresses, and calls `BackupVerification.validateExisting`
while retaining the destination lease. Candidate metadata never directly publishes a backed-up
badge. Every component must pass fresh local path, destination, size and SHA-256 checks first.
Keep these identities independent of thumbnail cache keys, PTP handles and filename-only matching.

Candidate reads batch at most 64 requested identities, seek indexed digests, then compare full
canonical strings using Swift equality. Keep every eligible historical record in conflict
detection and compute current duplicate counts before batching. Never replace this with the
newest row alone. The indexed empty-destination check must remain after publication recovery.
Run the generated Release scale probe from `apps/macos/scripts/PerformanceProbe` for repeatable
10k/50k/100k metadata measurements; see its README and `verification/PHASE-9.md` for limits.

Before an original run, call `beginSession` with its selected assets and complete-catalog identity.
Wire `onStaged` to `recordStaging` and `onPublication` to `recordPublication` before source writes
and exclusive publication. Wire the engine's `onVerified` callback to `recordVerified`; the engine independently awaits that
transaction after exclusive file finalization, even when UI cancellation has arrived. Await
`finishSession` before reporting the terminal history outcome. Preserve finalized originals and
truthful partial records on failure. Before current-catalog candidate matching, inspect pending
non-running journal entries for the selected destination using `BackupRecovery.inspect`. Only
fresh `.published` evidence can call `reconcilePublication`; await its transaction while holding
the lease. Staged/unknown files remain unverified and preserved, including ownership markers.
Do not clean up a `.cloakroll-staging-*` directory by name alone or treat it as a successful backup.

Use temporary caller-supplied database/destination URLs for tests. Hosted tests disable the default
application store and inject their own fixture storage. Check [Phase 6 evidence](verification/PHASE-6.md)
for the latest automated, native UI and physical acceptance results; reopening fixtures never
substitutes for the real device/reconnect gate.

See [Phase 7 evidence](verification/PHASE-7.md) for interruption boundaries, journal/migration
tests and the limits of generated-fixture process-exit tests versus physical USB/power loss.

## Offline history presentation

Phase 8 loads recent sessions independently of device discovery. `LibraryBackupPersistence`
publishes a bounded 100-session list with loading and error state; it retains the last successful
list after failures and rejects obsolete query results. `loadSessions()` handles UI retry without
throwing, while `refreshSessions()` remains an awaited throwing integration point for backup work.
Initial concurrent UI loads are coalesced; completed queries preserve the single application store.

History displays recorded session outcomes and counts. Opening this screen neither rechecks local
originals nor creates a current-library backed-up status. Only the existing identity match and
fresh file-verification path may do that. Show a destination's name/Finder action only when the
currently selected destination identifier matches that session. Do not infer paths for another
destination or open one merely because its folder name looks similar.

Keep History on native list/disclosure controls and system surfaces. Library-only search, view
options and the backup action bar belong to the library destination. Test offline/empty/error
states, refresh races, long labels, expanded details and compact/standard light/dark layouts.
[Phase 8 evidence](verification/PHASE-8.md) records the current checks and remaining accessibility,
older-runtime, icon and hardware gates.


## Beta packaging and Settings

[Release](RELEASE.md) documents the isolated build-tool setup and `scripts/prepare_beta.sh`.
It produces an Apple silicon-only beta DMG plus logs, checksums and a source-commit manifest.
The project and beta pipeline use arm64. Packaging rejects Intel/universal executables and
checks both the bundle and Mach-O minimum macOS version (26.0).

Settings follows the family’s native tabbed window, grouped forms and centered About header.
General, Backup, Notifications, Privacy and About remain app-side components. Closing Settings resets the next opening to General, matching CloakDrop.
The source/bug/privacy links are explicit user actions; there are no background network requests.
Bundled MIT and GRDB notices are readable offline from About → Open-Source Licenses.

Five taps on the About icon toggle the family Matrix easter egg. Tap the icon or card to stop;
leaving About resets it. Reduce Motion shows a still frame, and inactive scenes pause animation.
The Debug Dock Progress Examples window uses the production AppKit tile renderer. Sample
Backup Progress also updates the actual Dock without transferring files. The app-owned observer
coalesces whole-percent updates and survives closing the library window.
