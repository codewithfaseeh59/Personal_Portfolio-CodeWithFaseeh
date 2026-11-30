# Amir Faseeh Ur Rahman Khan: portfolio

My personal portfolio: a home page with my projects, skills and contact details,
and a case study of ScrollStudio at `/work/scrollstudio`. The production address
is <https://codewithfaseeh.vercel.app>.

## Tech stack

- Next.js (App Router) and React
- TypeScript in strict mode
- CSS Modules
- GSAP with ScrollTrigger, and Lenis, for motion (both switched off when the
  visitor prefers reduced motion)
- Poppins through `next/font`, served from the site itself
- Vitest and Playwright for tests, ESLint and Prettier for code quality

Scripts, styles, fonts and images are all served by the site. Nothing loads from
a CDN.

## Run it

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Build

```bash
npm run build
npm start
```

## Test

| Command                | What it does                      |
| ---------------------- | --------------------------------- |
| `npm test`             | Unit tests for data and utilities |
| `npm run test:e2e`     | Browser smoke test                |
| `npm run lint`         | ESLint                            |
| `npm run typecheck`    | TypeScript check                  |
| `npm run format:check` | Prettier check                    |

The smoke test builds the site, serves it on port 3100 and opens both pages in
Chromium. Install that browser once:

```bash
npx playwright install chromium
```

## Project structure

```
src/
  app/         Pages, global styles, icons, share images, robots and sitemap
  components/  React components, each with its CSS Module
  data/        The site's content, as typed objects
  lib/         Utilities: motion, metadata, clipboard, links
  types/       Shared types
public/        Images and the CV
tests/         Vitest unit tests
e2e/           Playwright smoke test
```

The files of the earlier static site (`index.html`, `css/`, `js/`, `assets/` and
`favicon.ico`) are still in the repository, and `vercel.json` still deploys them.

## Add a project

Content lives in `src/data/`. The components pick up new entries on their own.

| To add to     | Edit                       |
| ------------- | -------------------------- |
| Featured work | `src/data/projects.ts`     |
| More projects | `src/data/moreProjects.ts` |
| Experiments   | `src/data/experiments.ts`  |

1. Add one object to the list. The types in `src/types/project.ts` show the
   fields.
2. For featured work, put the screenshot in `public/images/projects/` and give
   its width, height and alt text.
3. Update the matching test in `tests/`, which lists the expected entries.

## License

[MIT](LICENSE)
