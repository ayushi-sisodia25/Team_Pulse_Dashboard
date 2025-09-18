# Team Pulse Dashboard

A role-based dashboard built with React, Redux Toolkit, and plain CSS. Team Leads can monitor member statuses and assign tasks. Team Members can update their status and manage task progress. No backend required.

## Tech Stack
- React (Vite)
- Redux Toolkit + React Redux
- TailwidCSS
- Recharts for status distribution charts

## Features
- Role toggle: Team Lead ↔ Team Member
- Live status updates: Working, Break, Meeting, Offline
- Task assignment (Lead): select member, title, due date
- Task management (Member): progress bar, ±10% controls, auto-complete at 100%
- Filtering by status and sorting by active tasks
- RandomUser API to seed team members
- Persist Redux state to localStorage
- Status distribution chart (Recharts)

## Getting Started
```bash
npm install
npm run dev
```
App runs on `http://localhost:5173` by default.

## Project Structure
```
src/
  components/
    Header.jsx
    MemberCard.jsx
    TaskForm.jsx
    TaskList.jsx
    StatusSelector.jsx
  pages/
    Dashboard.jsx
  redux/
    store.js
    slices/
      membersSlice.js
      roleSlice.js
  App.jsx
  main.jsx
```

## Environment
No env vars required. The app fetches sample users from `https://randomuser.me/`.


## Bonus Ideas
- Auto-reset status to Offline after 10 minutes inactivity
- Improved accessibility and keyboard navigation
