# Offline-First PWA Task Planner

A Progressive Web App built with React that works fully offline using service workers and IndexedDB.

## Features
- Full offline support via service workers (Workbox)
- IndexedDB persistence — tasks survive page refresh with zero backend
- Online/offline status indicator with live ARIA announcements
- Background sync badge — shows which tasks are pending server sync
- WCAG 2.1 compliant — keyboard navigable, ARIA labels throughout
- Installable on Android, iOS, and desktop via PWA manifest

## Getting Started

```bash
npm install
npm run dev
```

## Tech Stack
React 18 · Vite · vite-plugin-pwa · Workbox · IndexedDB · CSS Flexbox
