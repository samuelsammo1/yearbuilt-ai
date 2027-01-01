# YearBuilt AI

Create a completely new application named "YearBuilt AI" for the DEV Community New Year Challenge 2026. This is an original, standalone project, not an extension of any existing project.

PRODUCT GOAL
Build a polished, responsive developer year-in-review / time-capsule application: "Your year in code, told by AI." The primary competition target is Best Use of Google AI. The app must demonstrate a meaningful, secure Gemini integration rather than a generic chatbot.

VISUAL DIRECTION
Premium dark-purple developer dashboard; deep midnight/plum background, refined violet and indigo gradients, restrained gold accents, subtle glow, crisp typography, excellent spacing, elegant cards, tasteful charts and timeline visuals. Make it feel like a finished developer product, not a generic admin template. Fully responsive and accessible, with polished loading, empty, error and success states.

STACK / ARCHITECTURE
- React + TypeScript, Tailwind CSS and shadcn/ui.
- Supabase/PostgreSQL for persistence and Supabase Auth where authentication is implemented.
- Use Supabase Edge Functions (or the platform's secure server-side function equivalent) for Gemini requests. Never expose Gemini API keys, Supabase service-role keys, GitHub tokens, or other secrets in browser code. Use environment secrets and validate requests server-side.
- Integrate GitHub public API in a safe, rate-limit-aware way. Start with public profile/repository data and clearly label unavailable/private contribution data; do not invent activity or statistics.
- Keep a clean, typed, modular architecture and document setup, environment variables, database schema/migrations, security/RLS policies, and deployment.
- If Supabase project credentials or Gemini key are not yet available, build the integration interfaces and secure function scaffolding with clear setup instructions; do not fabricate credentials or pretend live integrations are connected.

CORE USER EXPERIENCE
1. Landing / overview: compelling hero, product explanation, example preview, clear CTA to create an archive.
2. Developer archive workspace: profile, year selector fixed initially to 2026, editable milestones, projects, technologies, lessons and goals.
3. Timeline: chronological milestones with dates, categories and evidence/source links.
4. Project showcase: project name, description, role, status (idea / in progress / completed), technologies, dates, links, outcomes and optional media. Clearly distinguish verified/imported facts from user-entered content.
5. GitHub connection/import: allow entering a GitHub username and retrieve public profile and public repositories; show source links and import confirmation. Never claim private contribution access.
6. Gemini Year-in-Review Studio: user selects included projects/milestones and generates a structured narrative, highlights, learning patterns, project summaries and suggested 2027 goals. Prompt Gemini to use only supplied facts, avoid unsupported claims, and flag missing information. Show editable generated output and a visible AI-generated label.
7. Insights: aggregate only actual archive data; no fabricated metrics. Include technology distribution and project-status summaries.
8. 2027 vision board: editable goals, categories, target dates and progress.
9. Shareable public archive / read-only presentation view with privacy controls and clear consent before publishing.
10. About / methodology / privacy information, explaining what data is stored and how AI-generated content is produced.

DATA MODEL
Design normalized Supabase tables and migrations for profiles, archives, projects, milestones, technologies (and project_technologies join), goals, generated_stories / AI generations, GitHub connections or import metadata, and public-share settings. Add created_at/updated_at, ownership relationships, indexes, constraints, and strict Row Level Security. Public archive reads must expose only explicitly published fields; private records must remain private. Do not store GitHub access tokens unless genuinely required; prefer public unauthenticated endpoints initially.

INITIAL CONTENT
Create a clearly marked sample/demo archive to make the UI understandable, but label every sample as demo data and make it removable. Do not silently present fictional achievements as the user's real history. Prepare an editable profile and empty-state onboarding so the owner can enter accurate 2026 details. The real user's known project names may appear as draft/unverified entries only if clearly labeled and editable: PiDataForce, AgentOps, WEBORA, ListLoom, ServicePilot AI, and Samtex Digital Technology. Do not invent dates, outcomes, usage numbers, awards, or completion statuses.

DELIVERABLES FOR THIS FIRST BUILD
- Build the complete frontend experience and coherent navigation.
- Establish typed data architecture and Supabase schema/migration/RLS design, implementing it where project backend provisioning permits.
- Create secure Gemini Edge Function scaffolding and a clear server-side prompt/response contract.
- Add GitHub public data import scaffolding and robust error/loading states.
- Include README with local setup, environment variable names (never values), Supabase setup, Gemini setup, GitHub API limitations, security notes, and deployment steps.
- Include a visible "Challenge submission" section with placeholders for DEV article URL, public repository URL, deployed URL, demo video and screenshots.
- Run available checks and fix build/type errors before reporting.

Do not publish or launch externally without asking. Do not purchase anything. Begin implementation now and report exactly what is implemented, what requires credentials or user action, and the next steps.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b34d5dcd-8175-4c4d-8619-eafed2565f5b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
