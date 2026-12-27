<div align="center">

<img src="./assets/banner.svg" alt="spider-forge banner" width="100%" />

<br />
<br />

[![CI](https://img.shields.io/github/actions/workflow/status/spideragentai/spider-forge/ci.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/spideragentai/spider-forge/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Biome](https://img.shields.io/badge/Biome-1.9-60A5FA?style=for-the-badge&logo=biome&logoColor=white)](https://biomejs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-2.1-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-A78BFA?style=for-the-badge)](./LICENSE)

<p>
  <a href="#-features">Features</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-web-ui--cli">Web UI & CLI</a> ·
  <a href="#-scripts">Scripts</a>
</p>

</div>

---

## ✨ Features

<div align="center">
  <img src="./assets/cards.svg" alt="spider-forge feature cards" width="100%" />
</div>

- **Strictest TypeScript** — `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, and `verbatimModuleSyntax` enabled out of the box.
- **Zero-Throw Error Handling** — Composable `Result<T, E>` primitives (`ok`, `err`, `mapResult`, `flatMapResult`, `tryCatch`).
- **Bounded Concurrent Runner** — Execute async pipelines with configurable worker concurrency and per-task millisecond telemetry.
- **Interactive Web Control Center** — Glassmorphic dashboard in [`docs/index.html`](./docs/index.html) with a live CLI simulator and pipeline visualizer.
- **Sub-Second Tooling** — Biome linting/formatting + Vitest testing + `tsup` ESM & `.d.ts` bundling.

---

## 🚀 Quick Start

```bash
git clone https://github.com/spideragentai/spider-forge.git
cd spider-forge
pnpm install
pnpm check       # typecheck + biome lint + vitest
pnpm build       # bundle ESM + declarations to dist/
```

Run the CLI directly:

```bash
pnpm cli doctor
pnpm cli bench
```

```text
╭────────────────────────────────────────────────╮
│  ⚡ spider-forge v1.0.0 · Environment Doctor   │
╰────────────────────────────────────────────────╯
[spider-forge] INFO  Runtime: Node v22.23.5 (linux/x64)
[spider-forge] OK    Node.js >= 20 -> v22.23.5
[spider-forge] OK    package.json present
[spider-forge] OK    tsconfig.json present
[spider-forge] OK    biome.json present
```

---

## 🧭 Architecture

```mermaid
flowchart LR
    CLI["⚡ src/cli.ts"] --> Doctor["🩺 core/doctor.ts"]
    CLI --> Runner["⚙️ core/runner.ts"]
    CLI --> Logger["🎨 core/logger.ts"]
    Runner --> Result["🛡️ core/result.ts"]
    Doctor --> Result
    UI["🌐 docs/index.html"] -.-> CLI
```

<details>
<summary><strong>📁 Project Structure</strong></summary>

```text
spider-forge/
├── assets/
│   ├── banner.svg          # Custom dark-mode hero banner
│   └── cards.svg           # Feature showcase cards
├── docs/
│   └── index.html          # Glassmorphic Web UI & pipeline simulator
├── src/
│   ├── core/
│   │   ├── doctor.ts       # Environment & repo diagnostics
│   │   ├── logger.ts       # Structured ANSI logger
│   │   ├── result.ts       # Type-safe Result<T, E>
│   │   └── runner.ts       # Bounded concurrent task runner
│   ├── cli.ts              # CLI entrypoint
│   └── index.ts            # Public library exports
├── tests/
│   └── core.test.ts        # Vitest unit tests
├── .github/
│   ├── workflows/ci.yml    # Typecheck, Lint, Test & Build CI
│   ├── dependabot.yml      # Automated dependency updates
│   └── PULL_REQUEST_TEMPLATE.md
├── .vscode/
│   ├── settings.json       # Biome format-on-save + inlay hints
│   └── extensions.json     # Recommended workspace extensions
├── AGENTS.md               # Engineering conventions for AI agents
├── biome.json              # Biome linter & formatter config
├── tsconfig.json           # Strict TypeScript config
└── vitest.config.ts        # Vitest & V8 coverage config
```

</details>

---

## 🌐 Web UI & CLI

Open [`docs/index.html`](./docs/index.html) in any browser (or enable **GitHub Pages** on `docs/`) to access the **spider-forge Control Center** featuring:
- Interactive CLI terminal preview (`doctor`, `bench`, `info`)
- Live concurrent pipeline simulator with adjustable worker count
- One-click command copy & architecture overview

---

## 🛠️ Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Watch mode for CLI development |
| `pnpm check` | Run `typecheck`, `lint`, and `test` together |
| `pnpm lint:fix` | Auto-fix formatting and imports with Biome |
| `pnpm test:coverage` | Run Vitest with V8 coverage report |
| `pnpm build` | Build ESM + `.d.ts` output into `dist/` |

---

<div align="center">
  <sub>Built with ⚡ by <a href="https://github.com/spideragentai">spideragentai</a> · Licensed under MIT</sub>
</div>
