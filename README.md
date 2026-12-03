# Calico Growth Hub

The customer-facing site for **Calico**, our growth planning software for local businesses. Business owners use the Growth Hub to read the Growth Playbook, browse customer stories, follow their 12-week plan and check how they're pacing every Monday.

It's built with Next.js (App Router) and TypeScript.

## Running it locally

You need Node 24 or newer (there's an `.nvmrc`, so `nvm use` will pick it up).

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site in development mode |
| `npm run build` | Builds the site for production |
| `npm start` | Runs the production build (run `npm run build` first) |
| `npm run check:titles` | Checks every Growth Playbook guide has its own page title. Run it while the site is running |

## Screens

| Screen | Path |
| --- | --- |
| Home, Features, Pricing, About | `/`, `/features`, `/pricing`, `/about` |
| Contact | `/contact` |
| Growth Playbook | `/playbook` and `/playbook/[slug]` (200 guides) |
| Customer stories | `/stories` |
| My plan | `/plan` |
| Growth Analytics | `/analytics` |

The logged-in screens don't have a real sign-in. Everyone is signed in as the owner of Hollow Oak Yoga.

## How it fits together

```
app/                 Routes (App Router)
  (marketing)/       Features, pricing, about, contact and customer stories
  (app)/             The logged-in area: My plan and Growth Analytics
  playbook/          The Growth Playbook
  actions/           Server Actions (the contact form)
  api/content/       Content for the marketing pages
components/          Shared components, grouped by area
lib/calico-api.ts    The Calico API client. Every read goes through here
lib/types.ts         The shapes of the data
data/                Seed data the API client loads on start-up
docs/designs/        Designs from the design team
scripts/             Helper scripts
```

## The Calico API

`lib/calico-api.ts` stands in for the real calico-api service. Every function returns a promise and waits a fixed amount of time before it resolves, the same as the real service. Some of the analytics calls are slow on purpose, because the real ones are.

Don't change this file. The real service behaves the same way, and the screens have to work against both.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
