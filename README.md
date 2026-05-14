# ljvivdashboard

Interactive dashboard built with Vite + React + TypeScript, deployed to GitHub Pages.

Live: https://danitustin.github.io/ljvivdashboard/

## Stack

- **Vite** (build + dev server)
- **React 18 + TypeScript**
- **Tailwind CSS** for styling
- **Recharts** for charts
- **GitHub Actions** for build + deploy to Pages

## Local development

```bash
nvm use            # uses Node 20 from .nvmrc
npm install
npm run dev        # http://localhost:5173/ljvivdashboard/
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```

## Deploy

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes `dist/` to GitHub Pages.

**One-time setup after the first push:**

1. Go to **Settings → Pages** in the repo.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

The workflow handles the rest.

## Adding your data

The starter loads `public/data/sample.json` via `src/lib/useDashboardData.ts`.
To wire in real content from your Hyperagent project:

1. Replace `public/data/sample.json` with your dataset (same shape, or update
   the types in `src/lib/types.ts`).
2. The `useDashboardData` hook fetches from `${BASE_URL}data/sample.json`, so
   the Pages subpath is handled automatically.

## Project layout

```
.
├── .github/workflows/deploy.yml   # CI: build + deploy to Pages
├── public/data/sample.json        # Sample dataset (swap for real data)
├── src/
│   ├── App.tsx                    # Dashboard shell
│   ├── components/                # Sidebar, Header, StatCard, TrendChart
│   ├── lib/                       # Data hook + types
│   ├── index.css                  # Tailwind directives + base styles
│   └── main.tsx                   # React entry
├── index.html
├── vite.config.ts                 # base: "/ljvivdashboard/"
└── package.json
```
