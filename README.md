# DEEN

**A quiet space for daily prayer.** DEEN is a browser-local journal for the five daily prayers. It lets you record a prayer, revisit a day, and see seven days of entries without creating an account.

[Open DEEN](https://areebaaazam.github.io/Deen/) · [Open the journal](https://areebaaazam.github.io/Deen/#journal)

## What it does

| Feature | How it works |
| --- | --- |
| Daily prayer journal | Mark or unmark Fajr, Dhuhr, Asr, Maghrib, and Isha for a selected day. |
| Seven-day view | Browse previous weeks or return to today. The overview shows what you recorded. |
| Local data | Browser storage on this device only. Nothing is uploaded or synced. |
| Accessible layout | Responsive, keyboard-operable controls and reduced-motion support. |

## Architecture

```mermaid
flowchart LR
    A["Choose a day"] --> B["Mark a prayer"]
    B --> C["Update the local journal"]
    C --> D["Render the day and seven-day view"]
    C --> E["Browser localStorage"]
```

`index.html` and `style.css` define the interface. `journal.mjs` handles date keys, entry validation and prayer toggles; `app.mjs` renders controls and saves the journal. There is no server, account system, or external API.

## Run and test

Open the GitHub Pages demo or run `python -m http.server 4173` from this folder and visit `http://localhost:4173/`. Run `node --test test.mjs` to check date handling, toggles, and storage validation.

## Boundaries

This is a browser prototype. It does not calculate prayer times, send reminders, or represent the separate Salah Companion app. Clearing browser data removes local entries.

## Copyright and reuse

© 2026 Areeba Azam. All rights reserved for the portions she owns. No open-source license is granted. Outside rights provided by applicable law or GitHub's Terms of Service, obtain written permission before copying, modifying, redistributing, or reusing the code. Third-party materials remain subject to their respective terms.
