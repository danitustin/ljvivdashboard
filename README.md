# ljvivdashboard

Live: **https://danitustin.github.io/ljvivdashboard/**

A faithful public copy of the LJV Fund IV Pacing Dashboard — the same view that lives inside Hyperagent, deployed as a single static `index.html` to GitHub Pages.

## How it stays current

The **LJV Pacing Bot** (a named agent inside Hyperagent) refreshes this dashboard on a schedule:

1. Pulls live data from Airtable (`appscMNr3oqUVYo9w`, "All Investments" table) and Notion (pipeline database).
2. Runs the `LJV Fund IV Pacing Dashboard` skill's `refresh_dashboard.py` to classify deals, apply the budget model, and generate a self-contained HTML page (ECharts + What-If Scenario Builder embedded).
3. Pushes the generated HTML to this repo as `index.html`.
4. GitHub Pages auto-deploys on push — the new dashboard is live within ~30 seconds.

**Add an investment to Airtable** → next scheduled refresh → dashboard updates automatically.

## Manual refresh

Tell the LJV Pacing Bot inside Hyperagent: *"refresh the pacing dashboard."* It does the full pull → classify → publish flow.

## Why no build pipeline?

The dashboard is a single self-contained HTML file with everything inlined (styles, ECharts CDN, what-if JS). GitHub Pages serves it directly from `main / root`. No build step, no node_modules, no workflow yaml — the simplest possible setup.
