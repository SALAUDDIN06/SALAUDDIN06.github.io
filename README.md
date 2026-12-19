# Mohammad Salauddin — Portfolio

Personal portfolio site built with **Vite + React + Tailwind CSS**, deployed to **GitHub Pages**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Deploy to GitHub Pages

1. Push this repo to `github.com/SALAUDDIN06/SALAUDDIN06.github.io` (the `main` branch).
2. In the repo **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` runs automatically on every push to `main` and deploys the `dist/` folder.

> The `vite.config.js` uses `base: '/'` which is correct for a `<username>.github.io` root repo. If you ever move this to a project repo (e.g. `github.com/SALAUDDIN06/portfolio`), change `base` to `'/portfolio/'`.

## Placeholders to replace

| File | What to replace |
|------|----------------|
| `src/components/Contact.jsx` | `EMAIL`, `LINKEDIN` constants at the top |
| `src/components/Hero.jsx` | Tagline sentence (line 12) |
| `public/portrait.jpg` | Your headshot (square or portrait crop works best) |
| `public/images/about.jpg` | Candid / event photo |
| `public/images/project1-4.jpg` | Cover images for each project |
| `public/cover.png` | 1200×630 OG share image |
| `index.html` | `og:url` and `twitter:image` domain if different |
| `src/data/projects.js` | Real project titles, descriptions, links, tech |
| `src/data/skills.js` | Add / remove skills as needed |
| `src/components/About.jsx` | Rewrite the four paragraphs in your own voice |
| `src/components/Footer.jsx` | Year if needed |
