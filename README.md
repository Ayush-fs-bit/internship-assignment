# Task Manager

A simple Next.js task manager with Firebase Authentication (email/password) and Firestore real-time sync.

## Features

- Sign up / log in with email and password
- Protected task dashboard (authenticated users only)
- Create, view, edit, complete, and delete tasks
- User-specific tasks stored in Firestore
- Live updates with Firestore `onSnapshot`
- Loading and error states for auth and task actions

## Data structure

Firestore collection: `tasks`

| Field         | Type      | Description                |
|---------------|-----------|----------------------------|
| `userId`      | string    | Firebase Auth UID          |
| `title`       | string    | Task title                 |
| `description` | string    | Optional details           |
| `completed`   | boolean   | Completion status          |
| `createdAt`   | timestamp | Created time               |
| `updatedAt`   | timestamp | Last update time           |

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project
3. Enable **Authentication → Email/Password**
4. Create a **Firestore** database
5. Register a web app and copy the Firebase config values

### 3. Add environment variables

Copy `.env.local.example` to `.env.local` and fill in your Firebase values:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 4. Deploy Firestore security rules

Use the rules in `firestore.rules` so users can only read/write their own tasks.

In Firebase Console → Firestore → Rules, paste and publish those rules.

### 5. Create the composite index

The app queries tasks with:

- `where("userId", "==", userId)`
- `orderBy("createdAt", "desc")`

Firestore will prompt for a composite index the first time this query runs. Open the link in the browser error and create the index, or create it manually in Firebase Console.

### 6. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/login` — log in
- `/signup` — create an account
- `/dashboard` — task dashboard (protected)

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```
