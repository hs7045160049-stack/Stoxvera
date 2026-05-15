# StoxVera (Firebase Edition)

This repository includes two run modes:

1. **Full mode (Next.js + Firebase)** for real production usage.
2. **Fallback mode (no dependencies)** when npm/network is blocked in restricted environments.

## Fastest way to run right now (any environment)
```bash
npm run run:anyhow
```
Then open `http://localhost:3000`.

## Full mode (recommended)
1. `cp .env.example .env.local`
2. Fill `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY`.
3. `npm install`
4. `npm run dev`

## One-command Firebase deploy (local machine)
```bash
npm run deploy:firebase
```
This script will:
- install dependencies,
- install Firebase CLI if missing,
- authenticate,
- select project `stox-vera`,
- deploy to Firebase Hosting.

## Manual deploy (if preferred)
```bash
npm i -g firebase-tools
firebase login
firebase use stox-vera
firebase deploy
```

## Live URL after deploy
Firebase prints URLs after a successful deploy, usually:
- `https://stox-vera.web.app`
- `https://stox-vera.firebaseapp.com`

## Why deploy cannot be completed from this hosted coding environment
This environment currently blocks npm package downloads (HTTP 403), so Firebase CLI cannot be installed here. Deployment works from your local VS Code terminal using the same repo.
