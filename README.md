# GainsFreak Web

A browser version of the GainsFreak mobile app, using the same UI and API. Sign in with an email code, manage your profile and weekly workout plan, record sessions and attendance, and review your training history.

## Run locally

1. Install Node.js 22 and run `npm install`.
2. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` to your API's URL, without a trailing slash. The API must allow requests from the web app's origin.
3. Run `npm start` to open the web app.

Run `npm run typecheck` to check types and `npm run build` to export a static site to `dist/`. The API URL is embedded at build time; rebuild after changing it. Serve the exported files over HTTPS in production. Sign-in tokens are stored in the browser's local storage; use trusted devices and protect the site against script injection.

This project is separate from the mobile client. Changes to one are not automatically applied to the other.
