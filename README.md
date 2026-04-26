# Kansai Slow-Drive: Flowers & Cats

Mobile-first one-page travel web app for a Kansai self-drive trip (2026-05-24 to 2026-05-31).

## Features
- Japanese healing-style UI with rounded cards
- Floating bottom navigation: Itinerary / Guide / Weather
- Daily itinerary cards with Google Maps links
- Packing list tool
- Travel notes and emergency info
- Local photo upload preview (stored in browser localStorage)

## Tech
- Plain HTML / CSS / JavaScript
- No build step required

## Local preview
```bash
python3 -m http.server 8000
```
Then open http://127.0.0.1:8000

## Notes
- Some Mapcode / parking / gas details are marked for later confirmation.
- Photo uploads are browser-local only in this demo version.
