#!/usr/bin/env bash
set -euo pipefail

PROJECT_ID="${1:-stox-vera}"

echo "[1/5] Checking Node..."
node -v

echo "[2/5] Installing dependencies..."
npm install

echo "[3/5] Ensuring Firebase CLI is available..."
if ! command -v firebase >/dev/null 2>&1; then
  npm i -g firebase-tools
fi

echo "[4/5] Authenticating and selecting project..."
firebase login --no-localhost
firebase use "$PROJECT_ID"

echo "[5/5] Deploying to Firebase Hosting..."
firebase deploy

echo "Done. Your live URLs are typically:"
echo "https://$PROJECT_ID.web.app"
echo "https://$PROJECT_ID.firebaseapp.com"
