# storybook-vite-vitest-cold-cache-repro

Reproduction for a Storybook + Vitest first-run failure when cache is cold.

## Environment

- Node: 22.x
- Package manager: pnpm
- storybook: 10.3.0-alpha.14
- @storybook/addon-vitest: 10.3.0-alpha.14
- vite: 7.2.1
- vitest: 4.0.18

## Repro (failing state)

1. Install deps:

```bash
pnpm install
```

2. Clear cache and run Storybook tests:

```bash
rm -rf node_modules/.cache
pnpm test-storybook
```

### Expected

The single story test passes.

### Actual

On first run from cold cache, Vite optimizes new dependencies during execution and reloads.
Then the test fails with a dynamic import fetch error under `node_modules/.cache/storybook/.../sb-vitest/deps/...`.

## Workaround

Add this to `.storybook/main.ts`:

```ts
viteFinal: async (config) => {
  config.optimizeDeps = {
    ...config.optimizeDeps,
    entries: ["src/**/*.stories.@(js|jsx|ts|tsx)"],
  };
  return config;
},
```

Then run again from cold cache:

```bash
rm -rf node_modules/.cache
pnpm test-storybook
```

The test passes on first run.

## Branches

- `main` / `failing`: baseline repro (no `optimizeDeps.entries` override)
- `workaround`: same repro + `optimizeDeps.entries` override in `.storybook/main.ts`
