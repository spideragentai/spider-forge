# AGENTS.md — Engineering Guidelines

This repository is structured for fast, strict, AI-assisted and human-friendly TypeScript development.

## Stack & Tooling
- **Runtime:** Node.js >= 20 (ESM-first)
- **Language:** TypeScript 5.7+ with `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes`
- **Lint & Format:** Biome (`pnpm lint`, `pnpm lint:fix`)
- **Testing:** Vitest (`pnpm test`, `pnpm test:coverage`)
- **Bundler:** `tsup` (`pnpm build`)

## Conventions
- Never use `any` or non-null assertions (`!`). Prefer `Result<T, E>` from `src/core/result.ts`.
- Keep modules small, pure where possible, and decoupled from CLI I/O.
- Always run `pnpm check` (`typecheck` + `lint` + `test`) before committing.
