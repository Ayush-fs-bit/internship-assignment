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


## AI Usage and My Involvement

### 1. AI Usage

AI tools such as ChatGPT and Cursor AI were used extensively to develop this application using a vibe-coding approach.

Cursor AI generated most of the application's code and handled the initial implementation, including:

- Initializing the Next.js application structure and creating components.
- Installing the required dependencies, including the Firebase SDK.
- Generating the `.env.local.example` file for Firebase configuration.
- Generating Firestore Security Rules in `firestore.rules` to manage user access to tasks.
- Assisting with the implementation of application functionality and resolving errors.

ChatGPT was primarily used for guidance in setting up the Firebase project, configuring Cloud Firestore, and enabling Email/Password Authentication.

### 2. My Involvement

My involvement in the development process included:

- Defining the project idea and its intended functionality.
- Providing prompts and instructions to Cursor AI.
- Creating and configuring the Firebase project.
- Setting up Firebase Authentication and enabling Email/Password sign-in.
- Creating the Cloud Firestore database and selecting its location.
- Deploying and configuring Firestore Security Rules.
- Making decisions about the technologies and services used in the project.

### 3. Acknowledgement

Most of the application's code was generated by Cursor AI rather than written manually by me.

This project was an opportunity to explore AI-assisted software development and understand how AI tools can be used to build applications through natural-language instructions.
