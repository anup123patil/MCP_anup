# Playwright MCP

A minimal TypeScript project for browser automation with Playwright.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install the browser binaries:
   ```bash
   npx playwright install --with-deps chromium
   ```
3. Run the demo script:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` - runs the sample script in TypeScript
- `npm run build` - compiles the project to `dist/`
- `npm run start` - runs the compiled JavaScript build
- `npm run test` - runs Playwright tests if you add them

## Notes

This project is intentionally small and easy to extend for browser automation or MCP-style automation workflows.
