# tomiwa.me

The personal site of Daniel Olumuyiwa, a software engineer at Microsoft in Seattle. Live at **[tomiwa.me](https://tomiwa.me)**.

The site is designed as a pilot's VFR sectional chart. The career is a magenta course line, roles are waypoints, and experience is written up as a flight log.

## What's on the page

- **Hero chart:** an SVG sectional generated at build time, with seeded terrain contours, water, a compass rose, a course line from VSR to AWS to MSFT, and a plane that flies the route every 60 seconds.
- **Work:** two case studies with diagrams, the App Package Library and the Teams MCP Server.
- **Flight log:** each role as a leg, with key figures beside what was done.
- **About and skills:** a short bio, interests outside work, and skills drawn as a chart legend.
- **Contact:** email, LinkedIn and GitHub.

Light and dark themes follow the system setting. Below 1080px wide, the hero switches to a stacked layout with a compact chart.

## Built with

- [Astro](https://astro.build/) 5, a static site generator
- [Tailwind CSS](https://tailwindcss.com/) v4
- TypeScript
- Overpass and Overpass Mono from Google Fonts

## Project structure

```
src/
├── config.ts            # All site content: route, flight log, skills, about, links
├── lib/chart.ts         # Generates the hero chart SVG
├── components/          # Header, Hero, Work, Log, Skills, Footer
├── pages/index.astro    # Page layout and meta tags
└── styles/global.css    # Colour tokens (light and dark) and shared classes
public/
├── favicon.svg
└── resume.pdf           # Web copy of the resume
```

To change content, edit `src/config.ts`. Components only read from it.

## Running locally

```
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The domain is registered with Cloudflare, and its DNS points at GitHub Pages.

The build reads the site URL and base path from the Pages configuration, so it works on both `tomiwa.me` and `oolumuyiwa.github.io/devportfolio`.

## Credits

Started from Ryan Fitzgerald's [devportfolio](https://github.com/RyanFitzgerald/devportfolio) template, since redesigned and rewritten. MIT licensed; see [LICENSE.md](LICENSE.md).
