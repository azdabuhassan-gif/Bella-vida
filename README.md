# Bella — Private Townhouse Microsite

## Deploy to Vercel

1. Push this repo to GitHub
2. Import into Vercel
3. Set these environment variables in the Vercel dashboard:

| Variable | Value |
|---|---|
| `SITE_PASSWORD` | your chosen access code |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp number (digits only, e.g. `971551683427`) |

4. Deploy. Done.

## Update unit statuses

Edit `data/status-overrides.json`:
```json
{
  "TH.05": "reserved",
  "TH.12": "sold"
}
```
Valid values: `available` · `reserved` · `sold`

Redeploy after changes.

## Update hotspot positions

Edit `data/hotspots.json`. Coordinates are in a 187×100 space matching the masterplan image aspect ratio. `x` and `y` are top-left corners.

## When the site goes public

Change `robots.txt` from `Disallow: /` to `Allow: /`.
