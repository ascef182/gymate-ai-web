# GymMate AI · Web

**Mobile-first web app for following a weekly workout plan, tracking consistency and chatting with an AI personal trainer.**

[![CI](https://github.com/ascef182/gymate-ai-web/actions/workflows/ci.yml/badge.svg)](https://github.com/ascef182/gymate-ai-web/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

Live demo: **[gymate-ai-web.vercel.app](https://gymate-ai-web.vercel.app)** · API: [gymate-ai-api](https://github.com/ascef182/gymate-ai-api)

> Built during the Full Stack Club bootcamp and extended on my own with tests and CI.

<!-- Add 3 screenshots here: home, workout day, AI chat. Save them in docs/ and reference them as ![Home](docs/home.png) -->

## Features

- **Google sign-in** with Better Auth, session checked on the server before each page renders
- **Onboarding** that collects body data, or lets the AI trainer ask for it in chat
- **Home** with today's workout and a weekly consistency tracker
- **Workout plan and day pages** with exercises, sets, reps and rest time; start and complete a session
- **Stats** with a consistency heatmap, current streak and completion rate
- **AI trainer chat** streamed token by token (`@ai-sdk/react`), rendered as Markdown, available as a floating panel on every page

## How it is built

| Topic | Approach |
|---|---|
| Rendering | Next.js App Router with React Server Components; data is fetched on the server and passed down |
| API client | Generated from the API's OpenAPI spec with [Orval](https://orval.dev), so request and response types always match the backend |
| Auth | Session cookie forwarded from the server component to the API in a custom fetch mutator (`app/_lib/fetch.ts`) |
| Mutations | Server Actions for starting and completing sessions |
| URL state | `nuqs` keeps the chat panel state in the query string |
| Forms | React Hook Form with Zod schemas |
| UI | shadcn/ui on Radix primitives, Tailwind CSS 4 |

## Running locally

Requires Node 20+, pnpm and the [API](https://github.com/ascef182/gymate-ai-api) running.

```bash
pnpm install
cp .env.example .env.local      # see variables below
pnpm dev                        # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_BASE_URL` | Public URL of this app (auth and OAuth callback) |
| `NEXT_PUBLIC_API_URL` | This app's `/backend` proxy, e.g. `http://localhost:3000/backend` |
| `API_ORIGIN` | The API's own URL, where the proxy forwards requests |

The browser only talks to this app: `/api/auth/*` and `/backend/*` are rewritten to the API in `next.config.ts`, so session cookies stay first-party on any domain.

Regenerate the typed API client after changing the API:

```bash
npx orval
```

## Tests and CI

```bash
pnpm test        # Vitest + React Testing Library
pnpm run build
```

GitHub Actions runs the tests and a production build on every push and pull request.

---

Made by [Pâm Ascef](https://github.com/ascef182), full stack developer.
