# Drum Library

## Get it on an Android tablet (no computer build needed)
1. Create a GitHub repository and upload these files, keeping the folders (including `.github`), on the `main` branch.
2. Open the **Actions** tab and wait for **Build Android APK** to finish.
3. Open the run, download **drum-library-apk**, unzip it on the tablet and open the APK. Allow installing from that source when Android asks.

## Add a song
Commit a new `.json` file to `songs/`. A new APK builds automatically. See `docs/SCHEMA.md`.

## Develop on a computer (Node 22.18 or newer)
    npm run setup
    npm start

## Status
Done: schema and validation, library with search and filters, song view with section isolation,
timeline, meter and dynamic tags, sticking toggle.
Next: metronome, tempo scaling, loops, auto-scroll.
