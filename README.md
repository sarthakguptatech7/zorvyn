# Zorvyn — Financial Dashboard

A clean, interactive finance dashboard built for tracking and understanding personal financial activity.

## Tech Stack
- React 18 + Vite
- Recharts (data visualisation)
- Lucide React (icons)
- Custom CSS (no UI library)

## Getting Started
npm install
npm run dev

## Features
- Dashboard overview with summary cards, area chart, and donut chart
- Full transactions list with search, filter, sort, and pagination
- Role-based UI: Admin (full access) vs Viewer (read-only)
- Add, edit, and delete transactions (Admin only)
- Export transactions to CSV (Admin only)
- Insights page with spending analysis and monthly comparison
- Animated number counters, chart draws, and page transitions
- Responsive layout for desktop, tablet, and mobile
- 60 realistic mock transactions across 7 months

## Role Switching
Use the dropdown in the top-right corner to switch between Admin and Viewer roles. Viewer mode hides all write operations and shows a read-only banner.

## Design Decisions
- Dark-first design using a near-black base (#07090F) with electric lime accent (#A8FF3E)
- Syne for headings, JetBrains Mono for all financial numbers, Inter for body
- All monetary values formatted in Indian number system (₹ format)
- State managed entirely with React hooks — no external state library needed at this scale
