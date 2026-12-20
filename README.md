<div align="center">

  [<img src="icon.svg?v=gold" width="128" height="128" alt="Pocketly logo">][site-link]

  <h3>Pocketly Website</h3>

  The public landing page for Pocketly — a free shopping and budgeting app with 13 practical money tools, available as a web app and an Android app.
  <br>
  <strong>[Visit the live site »][site-link]</strong>
  <br>
  <br>
  [Report a bug][issue-link]
  ·
  [Web app][web-link]
  ·
  [Android app][android-link]

  [![Deploy website][deploy-badge]][deploy-link]
  [![Live site][live-badge]][site-link]
  <br>
  [![Static HTML, CSS & JavaScript][static-badge]][files-link]
  [![No build step][build-badge]][run-link]
  [![Web & Android][platforms-badge]][platforms-link]

</div>

## Overview

[Pocketly Website][site-link] is the showcase and download page for [Pocketly][web-link] and [Pocketly for Android][android-link]. It is a single static page — plain HTML, CSS, and JavaScript with no framework and no build step — styled in a dark, gold-accented theme inspired by [stockfishchess.org][stockfish-link].

It explains both versions of the app side by side:

- **Pocketly for the web** — an installable PWA that runs in any modern browser and works offline after the first visit.
- **Pocketly for Android** — the same app bundled locally with Capacitor, built as a debug APK by GitHub Actions.

## What the site includes

- **Hero** with a browser + phone mockup drawn in pure CSS, key stats, and quick links to the web app and GitHub.
- **How it works** — enter the offer, Pocketly does the math, get a clear verdict.
- **Platforms** — cards for the web and Android versions, plus a feature comparison table.
- **13 money tools** — a summary card for every calculator in the app.
- **Why Pocketly** — privacy, offline support, cross-platform access, transparent math, Indian-rupee focus, and open source.
- **Download** — launch links, install steps, and a developer section with Web / Android command tabs.
- **Responsive navigation** with an accessible hamburger menu on small screens, scroll-reveal animations that respect `prefers-reduced-motion`, and keyboard-friendly focus styles.

## Files

  * [index.html][index-link] — the whole page: markup, inline SVG artwork, and a one-line theme script.
  * [styles.css][styles-link] — layout, theme tokens, mockups, and responsive rules.
  * [script.js][script-link] — mobile nav, developer code tabs, scroll reveals, and the footer year.
  * [icon.svg][icon-link] — the Pocketly logo.
  * [.github/workflows/deploy-pages.yml][deploy-link] — the GitHub Actions workflow that publishes the site to GitHub Pages.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```sh
python -m http.server 8124 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8124/index.html>. No build step or dependencies are needed; the Inter and Plus Jakarta Sans fonts load from Google Fonts when online and fall back to system fonts otherwise.

## Deploy

The workflow in `.github/workflows/deploy-pages.yml` deploys the repository root to GitHub Pages on every push to `main`, and can also be run manually from the **Actions** tab. Pages must be set to use **GitHub Actions** as the source in the repository's **Settings → Pages**.

## Related projects

- [Pocketly web app][web-link] — source and live site of the installable web app.
- [Pocketly for Android][android-link] — source and APK builds of the Capacitor-packaged Android app.
- [stockfishchess.org][stockfish-link] — design inspiration for the layout and tone.

[site-link]:          https://19sh0190-ux.github.io/pocketly-website/
[web-link]:           https://github.com/19sh0190-ux/pocketly
[android-link]:       https://github.com/19sh0190-ux/pocketly-android
[stockfish-link]:     https://stockfishchess.org/
[issue-link]:         https://github.com/19sh0190-ux/pocketly-website/issues
[platforms-link]:     #platforms
[files-link]:         #files
[run-link]:           #run-locally
[index-link]:         https://github.com/19sh0190-ux/pocketly-website/blob/main/index.html
[styles-link]:        https://github.com/19sh0190-ux/pocketly-website/blob/main/styles.css
[script-link]:        https://github.com/19sh0190-ux/pocketly-website/blob/main/script.js
[icon-link]:          https://github.com/19sh0190-ux/pocketly-website/blob/main/icon.svg
[deploy-link]:        https://github.com/19sh0190-ux/pocketly-website/actions/workflows/deploy-pages.yml
[deploy-badge]:       https://github.com/19sh0190-ux/pocketly-website/actions/workflows/deploy-pages.yml/badge.svg?branch=main
[live-badge]:         https://img.shields.io/badge/live-GitHub%20Pages-d4af37
[static-badge]:       https://img.shields.io/badge/HTML%20%2B%20CSS%20%2B%20JS-no%20dependencies-f4d675?logo=html5&logoColor=171204
[build-badge]:        https://img.shields.io/badge/build-none%20needed-0f9d6b
[platforms-badge]:    https://img.shields.io/badge/platforms-Web%20%26%20Android-34d399?logo=android&logoColor=white
