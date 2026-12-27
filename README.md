# ⚡ spider-forge

Ultra-modern, strict TypeScript engineering starter & CLI toolkit built for speed, safety, and clean architecture.

## ✨ Features

- **Strict TypeScript 5.7+** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`)
- **Biome** for blazing-fast linting, import sorting, and formatting
- **Vitest** with V8 coverage reporting
- **tsup** zero-config ESM + `.d.ts` bundling
- **Core Primitives**:
  - `Result<T, E>` (`ok`, `err`, `mapResult`, `flatMapResult`, `tryCatch`)
  - Bounded concurrent task pipeline runner (`runTasks`)
  - Structured ANSI `Logger`
  - Environment diagnostics (`runDoctor`)
- **GitHub Actions CI**, **Dependabot**, **VS Code God-Mode Settings**, and **`AGENTS.md`**

## 🚀 Quick Start

```bash
pnpm install
pnpm check       # typecheck + biome lint + vitest
pnpm build       # bundle ESM + declarations to dist/
pnpm cli doctor  # run environment health checks
pnpm cli bench   # run sample concurrent pipeline
```

## 📁 Structure

```text
src/
├── core/
│   ├── doctor.ts   # Environment & repo diagnostics
│   ├── logger.ts   # Structured ANSI logger
│   ├── result.ts   # Type-safe Result<T, E>
│   └── runner.ts   # Concurrent task pipeline runner
├── cli.ts          # CLI entrypoint
└── index.ts        # Public library exports
tests/
└── core.test.ts    # Vitest unit tests
```
