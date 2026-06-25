# AGENTS.md

This project is an internal metrics dashboard built with TanStack Start, React, Tailwind CSS, Chart.js, and Netlify.

## Architecture

- `src/routes/__root.tsx` defines document metadata and loads global styles.
- `src/routes/index.tsx` contains the dashboard route, mock data, Chart.js registration, chart configuration, and page layout.
- `src/styles.css` contains Tailwind setup plus global base styles.
- `public/` stores static assets served directly by the app.
- `netlify.toml` configures Netlify build and dev settings for the TanStack Start app.

## Data Model

All dashboard content is mock data defined in `src/routes/index.tsx`. There is no persistent storage or API layer because the current product request is a static internal dashboard prototype.

## UI Conventions

- Use Tailwind utilities for layout and component styling.
- Keep dashboard sections dense, scannable, and operational rather than marketing oriented.
- Use Chart.js through `react-chartjs-2` for visualizations.
- Register any new Chart.js elements near the top of `src/routes/index.tsx` before rendering related chart components.
- Use Lucide React icons for controls, metric cards, and activity markers.
- Keep chart containers at stable heights so charts do not resize unexpectedly during hydration.

## Development Notes

- The app uses TanStack Router file-based routes under `src/routes/`.
- Client-only chart rendering is guarded with a mounted state in `src/routes/index.tsx` to avoid server/client rendering issues.
- The mock data is intentionally local to the route for easy iteration; move it into modules only if the dashboard grows beyond one page.
