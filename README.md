# MCP demo

A small static app whose screenshots are reviewed in [Argos](https://argos-ci.com). It backs the `mcp-demo` team that the Argos MCP server is tested and reviewed against.

- `site/`: the app, plain HTML and CSS.
- `tests/pages.spec.ts`: one Playwright test per page, each taking an Argos screenshot.
- `.github/workflows/argos.yml`: runs the tests on every push to `main` and every pull request, and uploads the screenshots to Argos with GitHub Actions OIDC.

Run the tests locally:

```bash
npm ci
npx playwright install chromium
npx playwright test
```

Screenshots are only uploaded from CI.
