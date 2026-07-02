# Space Care Check-In Case Study

Space Care Check-In is a local-first wellness support app built as a PWA and iOS-ready Capacitor app.

This public repository is a portfolio case study. The private production repository, secrets, environment files, App Store credentials, and generated native project internals are intentionally not included.

## Links / Status

- **Live demo:** Not public yet; the public proof here is the screenshot set, architecture notes, and safe snippets.
- **Demo video:** Not published yet; a short walkthrough is the next proof item to add.
- **TestFlight/App Store:** Not publicly listed; iOS/TestFlight readiness is documented as part of the case study.
- **Repo highlights:** [highlights](highlights), [screenshots](screenshots), [architecture notes](docs/architecture.md), [safe snippets](snippets)

## What To Look At First (5 Minutes)

1. Review the four screenshots below to understand the check-in and wellness-support flow.
2. Open [highlights/README.md](highlights/README.md) for the quick hiring-manager view.
3. Skim [docs/architecture.md](docs/architecture.md) for the local-first privacy model.
4. Check [snippets/local-wellness-entry.js](snippets/local-wellness-entry.js) for a safe representative code sample.

## Screenshots

| Dashboard | Mood journal |
| --- | --- |
| ![Space Care dashboard](screenshots/01-dashboard.png) | ![Daily Mood Journal](screenshots/02-mood-journal.png) |

| Care Chatbox | Stress estimator |
| --- | --- |
| ![Care Chatbox](screenshots/03-care-chatbox.png) | ![Cortisol Level Estimator](screenshots/04-stress-estimator.png) |

## Tech Stack

- JavaScript, HTML, and CSS
- Progressive Web App
- Capacitor iOS wrapper
- Browser local storage
- Local notification/reminder concept
- GitHub Actions/TestFlight-oriented build workflow

## What I Built

- Built a local-first wellness support app with six core feature areas.
- Added self-assessment, journaling, mood tracking, sound therapy, guided reflection chat, reminder check-ins, and stress-signal estimation.
- Kept the guided reflection behavior on-device instead of sending private wellness entries to an external chatbot.
- Wrapped the web app for iOS with Capacitor and documented a no-local-Mac TestFlight path.
- Added privacy/support pages and generated native app assets.

## Architecture Notes

Space Care keeps the app simple and private by making the browser/device the source of truth for user entries.

See [docs/architecture.md](docs/architecture.md) for the longer architecture summary.

## Safe Snippets

The `snippets/` folder contains representative examples only. These examples are simplified and do not include private code, App Store credentials, or production configuration.

## Why This Matters

This project shows product thinking around privacy, wellness UX, offline/local behavior, and mobile packaging without requiring a full backend.
