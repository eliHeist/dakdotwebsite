# Repository Guidelines

## Project Structure

Dakdot’s portfolio uses SvelteKit 2, Svelte 5, TypeScript, and Tailwind CSS 4. Read `PRODUCT.md` and `DESIGN.md` before changing the UI.

- Define pages in `src/routes/**/+page.svelte` and shared layout behavior in `src/routes/+layout.svelte`. API handlers live under `src/routes/api/` in `+server.ts` files.
- Keep reusable components in `src/lib/components/`, motion actions in `src/lib/actions/`, and site content in `src/lib/data/`.
- Pair each local case study in `src/lib/data/projects/<slug>.ts` with its media in `static/projects/<slug>/`. Use the same slug for both.

## Development Commands

Use pnpm 10.34.9 as pinned in `package.json`.

- `pnpm install` installs dependencies.
- `pnpm dev` starts the Vite development server.
- `pnpm check` generates SvelteKit types and runs Svelte diagnostics. Use `pnpm check:watch` during development.
- `pnpm lint` checks formatting with Prettier. `pnpm format` rewrites files across the repository.
- `pnpm build` creates a production build. Run `pnpm preview` afterward to inspect it locally.

## Coding Style

Use tabs, single quotes, no trailing commas, and a 100-column print width. Prettier handles Svelte files through `prettier-plugin-svelte`. Name components in PascalCase, such as `ServicePage.svelte`. Follow existing Svelte 5 rune patterns for props and reactive state. Reuse theme tokens from `src/app.css`.

## Testing and Verification

The repository has no configured test runner or coverage threshold. Run `pnpm check`, `pnpm lint`, and `pnpm build` before submitting changes. Check affected pages on mobile and desktop. For motion changes, verify normal playback and append `?still` to the URL to check that content remains visible without animation.

## Commits and Pull Requests

Recent commits often use short, imperative summaries such as “Highlight customer journeys in five web case studies with fresh screenshots.” Keep each commit focused on one change.

In pull requests, describe the change, list affected routes and verification steps, and link related issues when available. Include mobile and desktop screenshots for visual changes.
