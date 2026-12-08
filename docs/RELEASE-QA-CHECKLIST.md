# Takhleeq Studio — Release QA checklist

This checklist records what can be verified from the repository and what still needs a person to test in real browsers and devices.

## Automated checks
- [x] Required app sections and PWA assets are present.
- [x] Key project, task, backup, evidence and language handlers are present.
- [x] Inline JavaScript and Notes Visualizer JavaScript parse successfully.
- [x] Notes Visualizer escapes user-provided HTML before rendering.
- [x] Notes Visualizer map and flashcard modes render in a lightweight runtime test.
- [ ] Exercise all project/task/backup/evidence flows in a real browser with test data.
- [ ] Verify service-worker install, update and offline behavior in supported browsers.

## Manual device checks
- [ ] Narrow mobile viewport: navigation, forms, dialogs, timeline and cards.
- [ ] Tablet viewport: sidebar, dashboard grid and text wrapping.
- [ ] Desktop Chrome, Firefox and Edge.
- [ ] Keyboard-only navigation and visible focus.
- [ ] Screen-reader spot checks for navigation and status messages.
- [ ] Urdu RTL layout and mixed Urdu/English text on mobile and desktop.
- [ ] PWA installation and offline reload after first visit.

## Data and privacy checks
- [x] Current architecture is documented as local browser storage, without login or cloud sync.
- [x] Evidence size limits are documented (1 MB per file; 4 MB aggregate).
- [ ] Test backup export/import using dummy data and malformed backup files.
- [ ] Test behavior after browser storage is cleared or quota is exhausted.
- [ ] Review privacy notice and terms with a qualified person before commercial use.
- [ ] Configure a monitored security contact before accepting public user data.

## Launch blockers / not implemented
- No production AI integration, accounts, cloud sync, public sharing or payment processing.
- Idea Lab and Notes Visualizer are local utilities, not AI services. Notes Visualizer remains free.
- No Android APK/AAB.
- No independent real-device/browser QA has been recorded yet.
- GitHub Pages deployment is a public prototype, not a production service.

Do not describe the app as commercially ready until the manual checks and launch blockers have been addressed.
