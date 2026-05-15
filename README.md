# StoxVera (Firebase Edition)

StoxVera is a full-stack SaaS web app for stock advisory businesses where admins send personalized signals and clients receive live guidance.

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind
- Firebase Authentication (Email/Password + Google)
- Firebase Firestore as primary backend database
- API routes for secure server-side operations
- Firebase Hosting (framework-aware Next.js deployment)

## Implemented Core
- Firebase auth session cookie flow (`/api/auth/session`, `/api/auth/logout`)
- User registration sync to Firestore (`/api/auth/register`)
- Advisory signal APIs (`/api/admin/signal`, `/api/advisory`)
- Chat + notifications APIs (`/api/chat`, `/api/notifications`)
- Protected routes middleware for `/dashboard` and `/admin`

## Run locally
1. `cp .env.example .env.local`
2. Set `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` from Firebase service account.
3. `npm install`
4. `npm run dev`

## Firebase project config included
Client Firebase config for `stox-vera` is prefilled in `.env.example` and in `lib/firebase/client.ts` fallbacks.

## Deploy on Firebase Hosting
1. Install Firebase CLI:
   - `npm i -g firebase-tools`
2. Login:
   - `firebase login`
3. Link project (already defaulted in `.firebaserc`):
   - `firebase use stox-vera`
4. Set production env vars for Next.js runtime (important for Admin SDK):
   - `firebase functions:config:set app.dummy="1"` (optional placeholder)
   - Prefer runtime env in CI/CD or Firebase App Hosting settings.
5. Deploy:
   - `firebase deploy`

## Firebase setup checklist
1. Enable Email/Password and Google providers in Firebase Auth.
2. Create Firestore database in production mode with region near users.
3. Add a web app and verify allowed auth domains.
4. Generate service account key and set server env values.
5. Add Firestore security rules with role-based access for admin/user docs.

## Suggested collection design
- `users/{uid}`: profile, role, subscription
- `advisorySignals/{signalId}`
- `notifications/{notificationId}`
- `messages/{messageId}`
- `subscriptions/{uid}`
- `payments/{paymentId}`
- `activityLogs/{logId}`
- `supportTickets/{ticketId}`

## Next steps to make it production-perfect
- Add Firestore realtime listeners in dashboard/chat UI for instant updates.
- Add role claim assignment via Firebase Admin custom claims.
- Add Razorpay checkout + webhook verification + invoice documents.
- Add forgot password, support tickets, economic calendar, and analytics widgets.
- Add robust Firestore rules, rate limiting, and audit logging.
