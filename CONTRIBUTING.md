# Contributing

## Setup

```bash
git clone https://github.com/ofekseroussi/dynamic-island.git
cd dynamic-island
bun install
bun run dev
```

## Running Tests

```bash
bun run test          # run once
bun run test:watch    # watch mode
```

---

## Code Style

- TypeScript strict mode is enforced — no `any`, no unused variables
- Components use named exports, not default exports
- Keep each file focused on a single responsibility
- Spring constants belong in `physics.ts`, not inline

---

## Commit Conventions

Follow [Conventional Commits](https://www.conventionalcommits.org):

```
feat: add timer activity
fix: squircle clip flicker on rapid state change
refactor: extract spring constants to physics.ts
docs: update contributing guide
```

Common types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`

---

## Adding a New Activity

New activities should be self-contained under `src/island/activities/<name>/`:

```
activities/<name>/
├── index.ts          ← public exports
├── states.ts         ← state types + dimension presets
├── useBehavior.ts    ← hover/timer logic (optional)
└── MyActivity.tsx    ← component(s)
```

- Register states and presets in `presets.ts`
- Mount a behavior component inside `<DynamicIsland.Root>`
- Add a `<DynamicIsland.Scene>` inside `<DynamicIsland.Content>`
- Never modify `Shell` — it is activity-agnostic by design

See `src/island/activities/call/` as a reference implementation.

---

## Submitting a PR

1. Fork the repo and create a branch: `git checkout -b feat/your-feature`
2. Make your changes and ensure tests pass: `bun run test`
3. Commit using conventional commits
4. Open a PR with a clear description of what and why
