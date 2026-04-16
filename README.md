# SparkMode — Dating Site Concept

SparkMode is a lightweight web app concept for a dating platform that stands out with feature-led matching.

## Unique features included

- **Story Profile Lab**: infer vibe tags from a short personal prompt.
- **Vibe Match Radar**: multi-axis compatibility instead of one score.
- **Date Quest Generator**: personalized date ideas from mood, budget, weather.
- **Green Flag Forecast**: evaluates first-message quality for warmth, curiosity, respect.

## Run locally

```bash
python3 -m http.server 8080
```

Then open: `http://localhost:8080`

## Deploy (free + always-on style hosting)

### Option A: Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel.
3. Vercel auto-detects static site and deploys.

A `vercel.json` file is included.

### Option B: Netlify

1. Push this folder to GitHub.
2. Create a new Netlify site from that repo.
3. Deploy with defaults (publish dir `.`).

A `netlify.toml` file is included.

## Note on deployment

I can prepare everything required for deployment in this environment, but actual public deployment requires connecting your own hosting account (Vercel/Netlify) so you can access the site anytime from your custom URL.
