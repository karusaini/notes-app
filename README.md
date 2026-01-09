# 📝 Notes Management App

## 📌 Project Overview

A simple Notes Management application built using **React (Next.js)** that allows users to **create, view, and delete notes**.

The project focuses on:

- Clean component architecture
- Predictable and scalable state management
- Thoughtful handling of all UI states (loading, empty, error)

This is a **frontend-only application**, with all data managed entirely in React state.

---

## 🛠 Tech Stack

- **Framework:** Next.js (Client-Side Rendering)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui (used minimally)
- **State Management:** React Hooks (`useState`, `useEffect`)

---

## ▶️ How to Run the Project

### Prerequisites

- Node.js **v18 or above**

### Installation

```bash
npm install

npm run dev
Open the app in your browser at:
 http://localhost:3000
```

Component Breakdown
App (page.tsx)

Root container of the application

Holds global state (notes, loading)

Manages data flow between components

Controls conditional rendering for:

Loading state

Empty state

Notes list

### NoteForm

Handles creation of new notes

Validates required Title field

Shows inline error messages

Disables submit button when input is invalid

Clears form after successful submission

### NoteList

Renders the list of all notes

Responsible only for iterating and rendering NoteItem components

### NoteItem

Displays individual note details (title and description)

Provides delete functionality

Responsive layout for mobile and desktop devices

### Loader

Displays a loading message on initial app load

Simulates an API call using setTimeout

### EmptyState

Displays a friendly message when no notes exist

Encourages users to add their first note

## State Management Explanation

All application state is lifted to the root component (page.tsx)

useState manages notes data and loading status

useEffect simulates an initial API loading delay

Data flows unidirectionally from parent to child via props

No duplicated or unnecessary state across components

This ensures:

Predictable updates

Clean data flow

Easy scalability
