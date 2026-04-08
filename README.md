# 📅 Interactive Calendar App

A modern, responsive calendar application built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Vite**. Features date range selection, a notes system tied to each month, and a fully responsive mobile layout.


---

## ✨ Features

### 🗓️ Calendar Grid
- Real-time calendar with accurate day/month/year rendering
- Monday–Sunday week layout with weekend highlighting (Saturday & Sunday in accent blue)
- Previous/Next month navigation with a "Today" button
- Greyed-out overflow days from adjacent months

### 📌 Date Range Selection
- Click any date to set a **start date** (solid blue circle)
- Click another date to set an **end date** — the range highlights in between
- Hover preview shows a provisional range before confirming
- Click the same start date again to deselect

### 📝 Notes System
- **Range Notes** — After selecting a date range, a popup appears to save a note tied to those dates
- **Manual Notes** — Type directly into the notes input lines on desktop
- **Month-Specific** — Each month has its own separate notes; switching months shows only that month's notes
- **Delete** — Hover over any note to reveal a delete (✕) button
- Input line count dynamically matches the number of weeks in the displayed month

### 📱 Responsive Design
- **Desktop** (≥768px) — Classic calendar card layout with side-by-side Notes panel and Calendar Grid
- **Mobile** (<768px) — Stacked layout with:
  - Top navigation bar (hamburger menu + profile icon)
  - Photo section with month/year overlay
  - Floating rounded calendar card
  - "Journal Notes" section with a + button to add notes
  - Bottom tab navigation (Explore, Calendar, Journal, Profile)

### 🖼️ Month-Specific Images
- Each month displays a unique, high-quality landscape photo
- Images are sourced from **Unsplash** via direct public URLs
- No CDN or API key required — works on Vercel deployments out of the box

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19.x | UI framework |
| TypeScript | 6.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| Vite | 8.x | Build tool & dev server |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (or yarn/pnpm)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/takeuforward-home-assignment.git

# 2. Navigate to the project directory
cd takeuforward-home-assignment/Calender

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173** (or the next available port).

### Build for Production

```bash
# Type-check and build
npm run build

# Preview the production build
npm run preview
```

---

## 📁 Project Structure

```
Calender/
├── public/
│   └── calendar-photo.png        # Fallback calendar image
├── src/
│   ├── App.tsx                   # Root component — state management, routing
│   ├── main.tsx                  # React entry point
│   ├── index.css                 # Global styles, Tailwind config, theme tokens
│   └── components/
│       ├── PhotoSection.tsx      # Header image with month/year overlay (desktop + mobile)
│       ├── CalendarSection.tsx   # Layout wrapper — Notes sidebar + Calendar Grid
│       ├── CalendarGrid.tsx      # Date grid, range selection, "Add Note" popup
│       ├── NotesSection.tsx      # Desktop sidebar notes with input lines
│       ├── MobileNotesSection.tsx# Mobile "Journal Notes" section
│       └── BottomNav.tsx         # Mobile bottom tab navigation
├── index.html                    # HTML entry point
├── package.json                  # Dependencies and scripts
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript configuration
└── tailwind.config.*             # Tailwind CSS theme (accent colors, fonts)
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-accent` | `#1a9fd4` | Primary blue — buttons, today highlight, range bands |
| `--color-accent-dark` | `#1589b8` | Hover state for accent elements |
| `--color-muted` | `#c0c0c0` | Greyed-out overflow days |
| `--font-body` | `Inter` | All text throughout the app |

---

## 📸 Screenshots

### Desktop View
A centered 600×700 white card with:
- Mountain photo header with blue geometric month/year overlay
- Side-by-side Notes (left) + Calendar Grid (right)

### Mobile View
A full-width stacked layout with:
- Top navigation bar
- Compact photo header
- Floating rounded calendar card
- Journal Notes with a floating "+" add button
- Bottom tab navigation

---

## 📄 License

This project was built as a take-home assignment and is for demonstration purposes.
