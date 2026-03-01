# Klimmaatje

A mobile web app for strength training for beginning climbers. Uses a structured 3-day schedule (push / pull / mixed) with progressions and antagonist work. Progress is stored in the browser with IndexedDB.

## Training schedule (daily, lower intensity on light days)

- **Monday, Wednesday, Friday** – Full sessions: push or pull + core + finger (and prehab on Fri).
- **Sunday, Tuesday, Thursday, Saturday** – Lighter days: fewer exercises, mostly prehab and core (e.g. YTW, wrist curls, plank, dead bug, hollow body, side planks, scapular hangs). Shorter and less taxing so you can train every day without burning out.

Each exercise on the Today screen shows an explanation (what it’s for and how to do it). You can mark any day as a rest day if you need to skip.

## Exercise categories

- **Pushing** – Push-up progressions (knee, standard, incline, decline), pike push-up. Balances pulling and supports shoulder health.
- **Core** – Plank (forearm, side), dead bug, hollow body (hold and rock), bird dog, leg raises. Builds tension and control for the wall.
- **Finger & grip** – Finger strength ring, finger curls, dead hang (open hand, then half crimp once ready), scapular pulls. Start light and progress slowly.
- **Pulling** – Inverted row (feet on floor or elevated), Australian pull-up, pull-up negative, band-assisted pull-up. Builds back and biceps for climbing.
- **Antagonist / prehab** – YTW, wrist curls, reverse wrist curls, face pulls. Reduces imbalance and injury risk.

## Progressions

In the **Log** tab you can pick any exercise and variation. Use easier options (e.g. push-ups on knees, incline rows) when starting, then move to standard and harder variations (decline push-ups, feet-elevated rows, half-crimp hangs) as you get stronger. The schedule suggests a balanced set; you can always log extra work or swap in a variation from the same category.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Open on your phone or in a narrow window for the mobile layout.

## Data

All data is stored in IndexedDB in your browser. No account or server. Use “Clear all history” in the Progress tab to reset.
