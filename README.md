# Sage — The Mentoring App

A React application for browsing and booking mentoring sessions on various software development topics.

## Features

- Browse a catalog of mentoring sessions (React, TypeScript, hooks, state management, performance, and more)
- View session details including description, duration, and date
- Book and cancel upcoming sessions
- Upcoming sessions sidebar with live count

## Tech Stack

| Library | Version | Role |
|---|---|---|
| [React](https://react.dev/) | 19 | UI rendering and component model |
| [React Router](https://reactrouter.com/) | 7 | Client-side routing (`/`, `/sessions`, `/sessions/:id`) |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 | Static typing across the entire codebase |
| [Vite](https://vite.dev/) | 7 | Dev server and production bundler |

State is managed with React's built-in `useReducer` + Context API — no external state library.

## Repository Structure

```
sage-the-mentoring-app/
├── public/                    # Static assets served as-is
├── src/
│   ├── assets/
│   │   └── sessions/          # Cover images for each session topic
│   ├── components/
│   │   ├── Navigation/
│   │   │   └── MainHeader.tsx # Top navigation bar
│   │   ├── Sessions/
│   │   │   ├── BookSession.tsx      # Book/cancel button logic
│   │   │   ├── SessionItem.tsx      # Single session card
│   │   │   ├── SessionsList.tsx     # Grid of session cards
│   │   │   ├── UpcomingSession.tsx  # Single upcoming session row
│   │   │   └── UpcomingSessions.tsx # Sidebar listing booked sessions
│   │   └── UI/
│   │       ├── Button.tsx     # Reusable button
│   │       ├── Input.tsx      # Reusable input
│   │       └── Modal.tsx      # Dialog overlay
│   ├── pages/
│   │   ├── Home.tsx           # Landing page
│   │   ├── Root.tsx           # Layout wrapper (header + outlet)
│   │   ├── Session.tsx        # Session detail page (/sessions/:id)
│   │   └── Sessions.tsx       # Sessions catalog page (/sessions)
│   ├── store/
│   │   └── sessions-context.tsx  # Global state (booked sessions) via Context + useReducer
│   ├── dummy-sessions.ts      # Static session data
│   ├── App.tsx                # Router setup
│   ├── main.tsx               # React entry point
│   └── index.css              # Global styles
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other Scripts

```bash
npm run build    # Type-check and build for production (output: dist/)
npm run preview  # Serve the production build locally
npm run lint     # Run ESLint
```
