# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Daniel Olumuyiwa's personal portfolio, built with Astro and Tailwind CSS v4 (originally forked from RyanFitzgerald/devportfolio, now redesigned). The design idea is a pilot's VFR sectional chart: the career is a magenta course line, roles are waypoints, and experience is a flight log.

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

## Architecture

- `src/config.ts`: single source of truth for all content (route waypoints, flight log legs and rows, skills, about, social links). Edit content here, not in components.
- `src/lib/chart.ts`: generates the hero chart SVG at build time (seeded terrain contours, water, grid ticks, compass rose, course line, data blocks, animated aircraft).
- `src/components/`: Header, Hero (chart + legend panel), Work (two case studies with HTML diagrams), Log (flight log), Skills (about, off duty, skills legend), Footer (contact).
- `src/styles/global.css`: design tokens (chart palette, light and dark via prefers-color-scheme) and shared classes (.wrap, .band, .section-head, .btn, .mono).
- `public/resume.pdf`: web copy of the resume without the phone number.

## Conventions

- Fonts: Overpass (display and text) and Overpass Mono (chart data, labels), from Google Fonts.
- Colours come from CSS variables in global.css; magenta (`--magenta`) marks the course line and what matters most.
- Below 1080px the hero switches to a stacked layout with a compact chart and an HTML waypoint list.
- Asset URLs must be prefixed with `import.meta.env.BASE_URL` so the site works on both the custom domain (https://tomiwa.me, registered at Cloudflare) and `<user>.github.io/devportfolio`.
- Deployment: `.github/workflows/deploy.yml` builds and publishes to GitHub Pages on push to `master`.
- Do not commit the local `Daniel Olumuyiwa Resume.*` files; they contain the phone number and are gitignored.
