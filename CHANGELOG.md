# Changelog

All notable changes to this site are documented here.
Every push to `main` deploys to prod, so each merge to `main` is a release.
Version lives in `client/package.json` (bump with `npm version patch|minor --no-git-tag-version` in `client/`).
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [Semantic Versioning](https://semver.org/):
patch for fixes and content updates, minor for new features or sections.

## [1.0.0] - 2026-12-06

### Added
- PR template with a frontend checklist (`.github/PULL_REQUEST_TEMPLATE.md`).
- This changelog, and versioning starting at 1.0.0.

### Changed
- Lighter rendering on phones (touch screens or width ≤ 768px): fewer, static background blobs; film grain off; no blur behind nav pills; 3D scenes at 1× resolution without anti-aliasing, half-size glass refraction, and half the stars.
- Content updated from the new resume: work descriptions shortened, RBC role renamed to AI Developer Co-op (Sep 2026 – Apr 2027), skills list refreshed, resume PDF replaced.
- Location changed to Toronto (hero label, contact chip, about text).
- Send message button no longer moves on hover.
- Footer year set to 2027.
- ESLint config fitted to the project (no PropTypes, three.js props allowed in canvas files, Node env for config files); lint passes in CI.

### Removed
- Leftovers from an older repo and unused files: `tgtgclone` package name and empty package fields, unused About/Contact/RainbowGradient/PageContext components, six unused photos (~10 MB), the unused dev HTML template, Vite's boilerplate README, legacy CSS, and tracked `.DS_Store` files.

### Fixed
- Get in Touch and View Resume buttons did not respond: the fixed 3D starfield canvas was capturing clicks over the whole page.
- Italic "Eugene" in the hero was clipped at the edges and on the "g" tail.
