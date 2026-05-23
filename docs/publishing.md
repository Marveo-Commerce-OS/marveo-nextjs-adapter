# Publishing

This package is prepared for npm publishing through GitHub Actions.

## One-Time Setup

1. Create an npm automation token.
2. In GitHub repository settings, add secret `NPM_TOKEN`.
3. Ensure package name and version are correct in package.json.

## Release Options

### Option A: Tag-based publish

1. Update version in package.json.
2. Commit and push.
3. Create and push a git tag like `v0.1.1`.
4. The `Publish Package` workflow runs automatically.

### Option B: Manual publish

1. Open Actions tab.
2. Run `Publish Package` via `workflow_dispatch`.

## Pre-Publish Validation

The workflow runs:

- `npm ci`
- `npm run ci` (typecheck + build)
- `npm publish --access public`

## Scoped Package Note

If publishing as `@marveo/nextjs-adapter`, update package `name` in package.json and keep `publishConfig.access` as `public`.
