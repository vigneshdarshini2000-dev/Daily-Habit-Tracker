# Daily Habit Tracker

A 2026-focused life tracker built with React, TypeScript and Vite. It brings daily habits and other personal tracking into one dashboard.

## Features

The app includes dashboard, healthcare, skills, trips, expenses, exercise, shopping and packing sections, plus binary habit tracking.

## Data and current status

State is stored in browser local storage. The app supports JSON backup export and import, and XLSX export.

Clearing browser storage may remove local data, so keep a backup. The initial year in the current source is 2026.

No automated test script is defined in package.json.

## Project structure

`App.tsx` manages state and navigation; `components/` contains the tracking views.

`constants.ts` and `types.ts` hold shared values and types; `index.tsx` is the entry point and `vite.config.ts` configures Vite.

## Contributing

Discuss proposed changes in an issue or submit a pull request describing the change and how it was tested.

## License

No license file is currently included. Contact the maintainer before reusing the code.

## Original AI Studio setup

The original template below mentions a Gemini API key. Vite maps it into client-side definitions.

A key embedded in browser code is not secret. Verify whether you need it and do not ship a sensitive key in a client bundle.

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1xNXqHrCAzraVVUclrFM81R86ECQHWBot

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
