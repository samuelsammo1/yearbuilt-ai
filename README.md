# YearBuilt AI

**Your year in code, told by AI.**

YearBuilt AI is a developer year-in-review and time capsule. It helps developers collect projects, milestones, technologies, lessons, and goals; review the provenance of each entry; and turn selected evidence into an editable year story.

## Current implementation status

This repository is actively being prepared for the DEV Community New Year Challenge. Treat the following as the honest status of this branch:

- Responsive dark-purple interface and primary workspace routes: implemented in the app; browser QA still required.
- Demo archive: retained as an explicit sample-data module, but new workspaces now start empty.
- Archive persistence: browser-local storage, namespaced by signed-in user ID; this is not yet cloud/database persistence.
- GitHub import: public profile and public repository metadata only; no private repositories or contribution history.
- Gemini: authenticated server-side generation is implemented on this branch using the Google Generative Language API and `GEMINI_API_KEY`. End-to-end live generation is not yet verified; the local sample preview is deterministic and must never be described as Gemini output.
- Public archive publishing: preview only; publishing is not enabled.
- Challenge submission assets: add only after deployment, screenshots, demo video, and article are actually available.

## Technology

- React 19, TypeScript, TanStack Start and TanStack Router
- Tailwind CSS v4 and shadcn/ui / Radix UI
- Supabase Auth client integration
- Vitest and Testing Library

## Local development

Requirements: Node.js compatible with the Vite version in `package.json`, and npm.

```bash
git clone https://github.com/samuelsammo1/yearbuilt-ai.git
cd yearbuilt-ai
npm install
cp .env.example .env
npm run dev
```

Use `npm run build`, `npm run lint`, and `npm test` before proposing a release.

## Environment variables

Copy `.env.example` to `.env` and provide the public Supabase project configuration for the intended environment:

- `SUPABASE_PROJECT_ID`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_URL`
- `VITE_SUPABASE_PROJECT_ID`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_URL`

These are public browser configuration values, not authorization secrets. Never put a Supabase service-role key, Gemini API key, Lovable API key, GitHub token, or other private credential in a `VITE_*` variable or commit it to Git. Private AI credentials belong only in the platform's server-side secret manager. Set `GEMINI_API_KEY` in the deployment environment's server-side secrets. The story-generation endpoint requires a valid signed-in Supabase user; it sends only selected projects, selected milestones, and the lesson text to Gemini. The server validates the structured response and rejects evidence IDs or project IDs that were not included in the request. Generation is not persisted to a cloud archive in this branch.

## Privacy and data boundaries

- New archives begin empty; sample content is illustrative only.
- Browser-local archive state is scoped by account ID when signed in and by a guest namespace otherwise. It is not a substitute for server-side persistence or database RLS.
- Public GitHub import is limited to information returned by unauthenticated public endpoints. A repository does not prove ownership, contribution, completion, impact, or activity in a particular year.
- AI story output must be grounded only in selected archive facts, preserve evidence identifiers, label missing information, and remain editable.
- Public sharing must remain opt-in and must use a separate, reviewed public snapshot. It is not enabled by this branch.

## Deployment

The project is connected to Lovable. Changes merged or pushed to the connected branch can sync into the Lovable project. Review the branch and run the checks before publishing through Lovable. Do not deploy until authentication, environment configuration, persistence, privacy, and mobile/desktop QA have been checked.

## Competition submission checklist

- [ ] Public repository visibility confirmed
- [ ] Deployed application URL verified
- [ ] Gemini integration exercised end-to-end with evidence-linked output
- [ ] Screenshots captured from the real app
- [ ] Short demo video recorded
- [ ] DEV article published with accurate build notes
- [ ] Challenge submission completed by the entrant

## Project principles

1. Facts before flair.
2. Demo data is never presented as a user's history.
3. Imported metadata is attributed and not treated as proof.
4. AI output is transparent, reviewable, and editable.
5. Private by default; public only after explicit consent.
