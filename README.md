# GainsFreak Web

A standalone Next.js and TypeScript website with the same training journal features as the mobile app: email-code sign-in, profile, weekly plans, workout sessions, attendance, and history.

## Run locally

1. Install Node.js 22 and run `npm install`.
2. Copy `.env.example` to `.env` and set `NEXT_PUBLIC_API_URL` to your API URL, without a trailing slash. The API must allow requests from the website's origin.
3. Run `npm run dev` and open `http://localhost:3000`.

Run `npm run typecheck` for type checking and `npm run build` for a production build. Use `npm start` after building. The public API URL is embedded at build time; rebuild after changing it. Tokens are stored in browser local storage. This is an independent project; changes to the mobile app are not applied automatically.

## Deploy to Vercel

Import this repository into Vercel and select the Next.js framework preset. Set `NEXT_PUBLIC_API_URL` in the Vercel project environment variables to the deployed API URL, for example `https://gainsfreak.vercel.app`. Deploy using the default build command (`npm run build`); Vercel handles the Next.js output automatically. Redeploy after changing the environment variable. Ensure the API allows browser requests from the deployed website's origin.
