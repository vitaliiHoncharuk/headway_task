# Who Wants to Be a Millionaire

A trivia game built with Next.js, TypeScript, and CSS Modules. Answer 12 progressively harder questions to win the grand prize of $1,000,000. Fully responsive from iPhone 8 to 4K displays.

### Prerequisites

- Node.js 18+
- pnpm 9+

### Installation

```bash
cd headway_task
pnpm install
```

### Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm build
pnpm start
```

## Available Scripts

| Script              | Command                | Description                             |
| ------------------- | ---------------------- | --------------------------------------- |
| `pnpm dev`          | `next dev --turbopack` | Start development server with Turbopack |
| `pnpm build`        | `next build`           | Create production build                 |
| `pnpm start`        | `next start`           | Start production server                 |
| `pnpm lint`         | `eslint .`             | Check for lint errors                   |
| `pnpm lint:fix`     | `eslint . --fix`       | Auto-fix lint errors                    |
| `pnpm format`       | `prettier --write .`   | Format all files with Prettier          |
| `pnpm format:check` | `prettier --check .`   | Check if files are formatted            |
| `pnpm type-check`   | `tsc --noEmit`         | Run TypeScript type checking            |
| `pnpm test`         | `vitest run`           | Run all unit tests                      |
| `pnpm test:watch`   | `vitest`               | Run tests in watch mode                 |

## Game Configuration

The game is driven by a single JSON config file at `src/config/game.json`. Edit it to customize the game without changing any code.

The config is extensible by design:

- **Variable answer counts** -- questions can have 4 or more answer options.
- **Multiple correct answers** -- each question requires at least one correct answer but supports more.
- **Customizable prize ladder** -- add, remove, or reorder prize steps. Milestone prizes determine the guaranteed amount earned on an incorrect answer.
- **Runtime validation** -- the config is validated at startup. Invalid configs produce clear error messages instead of silent failures.
