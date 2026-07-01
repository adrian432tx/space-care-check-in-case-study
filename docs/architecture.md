# Space Care Check-In Architecture Notes

## Product Goal

Space Care Check-In was built as a lightweight wellness support app that could run locally, work as a PWA, and be wrapped for iOS.

## Main Components

- **Static app shell:** HTML, CSS, and JavaScript.
- **Feature tiles:** self-assessment, journaling, sound therapy, guided reflection, check-ins, and stress-signal estimation.
- **Local storage:** saves mood and journal entries on the current device.
- **Guided reflection:** on-device chat-style prompts rather than external chatbot calls.
- **Reminder concept:** browser/local notification flow for check-ins.
- **Capacitor wrapper:** iOS packaging path with generated assets and TestFlight workflow notes.

## Privacy Pattern

The app was designed to be local-first:

- Wellness inputs stay on the device/browser.
- The guided reflection chat does not require an external chatbot.
- The stress estimator is framed as a wellness signal, not a medical diagnosis.
- Privacy and support pages are part of the release package.

## What I Would Improve Next

- Add encrypted export/import for user-owned history.
- Add optional iCloud/device sync only if the privacy model stays clear.
- Add more accessibility checks around mood and journaling flows.
- Add automated UI checks for the six feature tiles and demo checklist.

