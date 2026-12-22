# Recallody web

English and German product website for the Android application. Designed for a Netlify site served at the domain root. It also runs on any static host that serves directory index files. No API key, application server or remote fonts are needed.

## Run locally

Use Node 22.12+ or 24 and npm. From this folder, run the following in PowerShell.

```powershell
npm ci
npm run dev
```

Open the address printed by Vite. To generate and inspect the production version, run the following.

```powershell
npm run build
npm run check
npm run preview
```

Run `npm run standalone` to rebuild and also create an optional offline preview named `Recallody-Preview.html`. This single file uses hash navigation for local browsing. Speech playback depends on the device and installed voices. Use the contents of `dist` for hosting.

## Before publishing

This delivery is a private review draft. The production files are technically deployable, but publishing them makes the content public. The noindex tag is not an access control.

1. In `src/config.js`, set only contact information suitable for public display. Add the provider’s legal name, approved business address lines, support email, and review date. Do not enter credentials.
2. Review and complete both language versions of `src/Legal.jsx` against the shipping Android build and actual hosting. Cover identity, contact, applicable register and tax identifiers, processing purposes and legal bases, recipients, hosting logs and retention, international transfers, user rights and complaints, purchases and refunds, and applicable consumer disclosures. Verify purchase restoration, pricing model, SDKs and any support data handling. Check consistency with the app and Google Play forms. Only after review set `reviewed` to true. Draft notices and noindex remain until all required configuration fields are present.
3. Keep `playURL` empty until the real Play listing is available. Then set it to the verified public listing URL and rebuild. This switches the header to a direct link and removes the launch FAQ. Review `src/content.js` if features change.
4. Run `npm run build` and `npm run check`. Extract the Netlify ZIP for a manual preview, or use your rebuilt `dist` folder for the updated site. Upload the folder containing index.html directly to Netlify Drop. For Git deployment the included netlify.toml builds this repository.
5. Check the live links in a logged-out browser. The English routes are `/`, `/support/`, `/privacy/`, `/terms/` and `/impressum/`. The German routes use the prefix `/de/`. Use the direct privacy URL only after the policy is finalized.

## Implementation

- Vite, React, Tailwind CSS and Motion. Lucide icons and local DM Sans. Bundled third-party notices are in public.
- `src/App.jsx` holds the shared page shell and help search. `src/Deck.jsx` handles bilingual flashcards, a browser speech button and a five-question picture quiz. Scores are in memory only. Browser voices may use provider services.
- `scripts/prerender.mjs` creates static HTML for each page, ready for hydration. `scripts/standalone.mjs` builds the optional preview. The zip for uploading has no dependency on the source zip.
- The Recallody mark, favicon and touch icon are the original app files. The flashcard scenes and feature illustrations were created for this website. The website preview is interactive and does not connect to a mobile account or process purchases.

## App tour

The offline delivery is named Recallody-Motion.html. The standalone script creates the same file under the standard build name Recallody-Preview.html.

- Edit the 15 English and German entries in `src/tour.js`. The middle chapter covers the nine learning modes. The other chapters cover creating cards, managing lists, and using Leitner.
- `src/Tour.jsx` handles the mobile selector, swipe gestures, preview, replay and the optional timed walkthrough. Play tour starts at the selected mode and advances every six seconds. Manual navigation stops playback. A user who prefers reduced motion sees static examples.
- `src/Screen.jsx` and `src/Scenes.jsx` render fourteen illustrative views adapted from the app components, including all nine animated study examples. They only use English and German sample content. They do not access the microphone, camera, workbook files or any app data. The folders page uses an Android screenshot, stored in `public/tour/`.
- To substitute a screenshot, save a clean English/German WebP under `public/tour/`, add a literal `src: "/tour/name.webp"` to the corresponding entry in `src/tour.js` and rebuild. This also changes the caption and replaces any animation for that scene. Current frame dimensions assume a 709 × 1536 capture with the system bars cropped by CSS. Inspect any new images for privacy and language before publishing.
