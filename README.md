# Sanjay Singh Rawat — Portfolio

Personal portfolio built with React 19, TypeScript, Vite and React-Bootstrap.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS values
npm run dev
```

## Scripts

| Command             | What it does                               |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Start the dev server (http://localhost:5173) |
| `npm run build`     | Type-check and build to `dist/`            |
| `npm run preview`   | Serve the production build locally         |
| `npm run lint`      | Run ESLint                                 |
| `npm run typecheck` | Run the TypeScript compiler only           |

## Editing content

All text lives in `src/data/`:

- `site.ts` — name, email, resume and social links
- `experience.ts` — work experience
- `projects.ts` — projects (`featured: true` shows them at the top)
- `skills.ts` — skill logos in the scrolling strip

## Contact form

The form sends mail through [EmailJS](https://www.emailjs.com/). Set these env vars locally in `.env.local`
and on the hosting platform:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

The template receives `name`, `email`, `phone`, `time` and `message`.
