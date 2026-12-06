**General Checklist:**

- [ ] Lint passes: `npm run lint` in `client/` (auto-fix with `npx eslint . --fix`)
- [ ] Unused imports and variables removed
- [ ] Tests pass: `npm test` in `client/`
- [ ] Build passes: `npm run build` in `client/`
- [ ] All dependency changes reflected in `client/package.json` and `client/package-lock.json` is up-to-date
- [ ] Checked on mobile (touch screen or width ≤ 768px): scrolls smoothly, buttons and links clickable
- [ ] Checked in both night and day themes
- [ ] Version bumped in `client/package.json` (patch for fixes/content, minor for features)
- [ ] `CHANGELOG.md` updated under the new version (`## [x.y.z] - YYYY-MM-DD`)
- [ ] Testing instructions have been added in the repo or in this PR

**Additional Checklist for Content PRs:**

- [ ] This PR updates site content (work, skills, about, resume)
- [ ] Resume PDF copied to `client/src/public/Bradley_s_Resume.pdf` and matches site text
