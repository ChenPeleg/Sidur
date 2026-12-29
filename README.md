# Sidur

Answering car needs for a communal community transportations.

This is highly experimental and still under development.

https://chenpeleg.github.io/Sidur

## Tests

Use Node 24.

```sh
npm test               # unit and component tests (Vitest)
npm run test:e2e       # end-to-end tests in a real browser (Playwright)
npm run test:e2e:ui    # the same, in Playwright's interactive window
```

Before the first end-to-end run, install the browser with `npx playwright install chromium`.
The tests start their own server on port 3100. When a test fails, its screenshot and trace are in
`test-results/`; open a trace with `npx playwright show-trace <trace.zip>`.
