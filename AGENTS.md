# Poésie Café

- **The site is live and public.** Every push to `main` automatically builds and deploys to production. Review the full diff and verify affected pages before pushing.
- Keep visitor-facing text, metadata, and dates in French.
- Airtable is the source of truth for the agenda.
- Test newsletter signups with a mock or a Brevo test list to avoid adding contacts to the live list.
- Preserve PostHog's production-domain restrictions and privacy masking.

## Designer-approved appearance

- Preserve the approved design on mobile and desktop, including layout, typography, colors, spacing, visible copy, animations and focus styles.
- SEO and accessibility work may change metadata, semantics and accessible names while preserving the visible experience. Document any fix that would change the design and wait for designer approval before implementing it.
- For PRs that affect rendering, compare the affected states against `main` on mobile and desktop. Aim for zero pixel differences and investigate any changes before merging.

## Verification

- Use Node.js 22 and `npm ci` for a clean install.
- Match the pull request checks with `npm run lint -- --deny-warnings` and `npm run typecheck`. Neither requires service credentials.
- Review changes from `npm run lint:fix` and remove obsolete suppression comments.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
