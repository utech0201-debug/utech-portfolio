# Utech Portfolio

A personal developer portfolio by Oscar Dziedzorm (Utech), built to present software projects, technical interests, practical learning, and contact information.

## Features

- Responsive portfolio homepage and navigation
- Project directory with search and category/technology filters
- Individual project case-study pages
- Learning Lab with searchable lessons and video playback
- GitHub profile information fetched from the GitHub API
- Contact form with server-side validation and Resend email delivery
- Search metadata, sitemap, robots rules, and structured data
- Accessible mobile navigation and reduced-motion-aware UI

## Technology

- **Framework:** Next.js App Router
- **UI:** React, TypeScript, Tailwind CSS
- **Motion and icons:** Framer Motion, Lucide React, React Icons
- **Validation:** Zod
- **Email:** Resend
- **External data:** GitHub REST API
- **Deployment target:** Vercel

Project case studies describe the technologies used by each individual project. This portfolio itself does not use Prisma or PostgreSQL.

## Getting started

Use Node.js 22 (or a compatible supported LTS release) and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values you need.

| Variable | Required | Purpose |
| --- | --- | --- |
| `GITHUB_USERNAME` | Yes for live GitHub profile data | GitHub account used by the profile integration |
| `GITHUB_TOKEN` | Optional | Raises GitHub API limits and enables authenticated GraphQL requests where used |
| `RESEND_API_KEY` | Yes for contact email | Resend API key |
| `CONTACT_EMAIL` | Yes for contact email | Inbox that receives portfolio messages |
| `RESEND_FROM_EMAIL` | Recommended for production | Sender address/domain verified in Resend |

The contact endpoint falls back to Resend's onboarding sender when `RESEND_FROM_EMAIL` is omitted. That sender is intended for initial testing and is subject to Resend's test-mode recipient restrictions. Configure a sender on a domain verified in your Resend account before relying on the production contact form.

Never commit `.env.local`, API keys, or other credentials.

## Validation

```bash
npm run lint
npm run build
```

The GitHub Actions workflow also installs from the lockfile, runs the dependency audit, lint, and production build for the portfolio feature branch and pull requests targeting `main`.

## Main routes

- `/` — portfolio homepage
- `/projects` — project directory and filters
- `/projects/[slug]` — project case studies
- `/learning` — Learning Lab
- `/connect` — contact/business-card landing page

## Project content

Project descriptions distinguish live applications, active development, and ongoing learning. Illustrative project previews are interface concepts, not screenshots of deployed products. Add real project screenshots only when they are available and verified.
