# Internal Pulse Dashboard

Internal Pulse Dashboard is a mock analytics dashboard for reviewing team metrics, revenue movement, and activity signals in one place. It is designed as an internal operations view with colorful Chart.js visualizations, KPI cards, a team metrics table, and a recent activity feed.

## Key Technologies

- TanStack Start with React 19
- TanStack Router file-based routing
- Chart.js with react-chartjs-2
- Tailwind CSS 4
- Lucide React icons
- Netlify deployment via the TanStack Start Netlify plugin

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

The app runs as a single dashboard page at `/`. The data is intentionally mocked in `src/routes/index.tsx` so the dashboard can be reviewed without a backend or database.
