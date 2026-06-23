# node-first-match-nest-express

A single `package.json` that declares **both `@nestjs/core` and `express`** as
dependencies.

- `@nestjs/common` / `@nestjs/core` / `@nestjs/platform-express` plus an
  explicit `express` dependency.
- TypeScript source in `src/`, compiled to `dist/` (`tsc`).

## Expected on deploy
**First-match detection → classified as NestJS (not Express).** Nest itself runs
on top of Express (`@nestjs/platform-express`), so `express` legitimately shows
up in the dependency list. A detector that checks Nest before Express must pick
**NestJS** — the presence of `express` should not downgrade it to a plain
Express app.

Happy-path: `tsc` builds to `dist/main.js`, `npm start` boots Nest.

## Run
```bash
npm install
npm run build
npm start
```
