# DataDash

![DataDash](image.png)

A production-style SaaS dashboard built with Next.js, TypeScript, Tailwind CSS, Firebase Auth, and Chart.js.

It includes authentication, protected routes, real data fetching, a responsive dashboard UI, theme switching, and performance optimizations.

---

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- shadcn/ui
- Firebase Authentication
- Chart.js
- Dynamic imports & route-based loading

---

## Features

- Email/password authentication via Firebase
- Protected dashboard routes
- Metrics (users, revenue, churn)
- Revenue chart
- Responsive sidebar layout
- Dark / light mode with persistence
- Lazy loaded chart component
- Global error boundary
- Route-level loading skeletons

---

## Setup

### Authentication

This app uses Firebase Email/Password authentication.

Sign-ups are disabled. Only pre-created users can log in.

To test the app, use an account that already exists in the Firebase project.

1. Clone the repo
   git clone <your-repo-url>
   cd <repo-name>

2. Install dependencies
   npm install

3. Add environment variables

Create a `.env.local` file:

NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

4. Run the app

npm run dev

5.  Open http://localhost:3000

---

## Design & Technical Notes

- Firebase Auth was used to handle real user authentication and session persistence.
- Chart.js is lazy loaded to reduce initial bundle size.
- Dark mode is implemented using Tailwind class strategy and persisted in localStorage.
- The dashboard uses real API data (mocked where necessary) to simulate a SaaS backend.
- App Router error boundaries and loading states ensure production grade resilience.
- shadcn/ui was used for accessible, production-grade UI components such as the theme switch.

---

## Trade-offs & Decisions

- Automated tests were kept minimal to prioritize delivering a complete, production-ready UI and user flow within the time constraints.
- A global state library (Redux, Zustand, Jotai) was not added because React Context and local state were sufficient for this app’s scale, reducing unnecessary complexity and bundle size.

## Demo

Add deployed link here.
