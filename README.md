<div align="center">

# Smart Campus One-Stop Assistant

### A complete React campus experience for students and administrators

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-AI-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)
[![License](https://img.shields.io/badge/License-Academic-blue)](#license)

**Announcements · Events · Facilities · Navigation · Complaints · AI · Feedback**

</div>

<br>

<div align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./public/project-preview.svg">
    <img src="./public/project-preview.svg" alt="Animated Smart Campus Assistant dashboard preview" width="100%">
  </picture>
</div>

<br>

> **Smart Campus Assistant** centralizes campus services in one responsive, polished portal. Students can discover information, submit and track requests, register for events, navigate campus locations, talk to an AI assistant, and share feedback. Administrators can manage service requests, announcements, events, and sentiment results.

---

## Table of Contents

- [Project Highlights](#project-highlights)
- [Application Preview](#application-preview)
- [Feature Matrix](#feature-matrix)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Student Experience](#student-experience)
- [Administrator Experience](#administrator-experience)
- [Gemini AI Assistant](#gemini-ai-assistant)
- [Routes](#routes)
- [Getting Started](#getting-started)
- [Demo Accounts](#demo-accounts)
- [Environment Configuration](#environment-configuration)
- [Available Scripts](#available-scripts)
- [Data and Persistence](#data-and-persistence)
- [Project Structure](#project-structure)
- [User Journey](#user-journey)
- [Responsive and Accessible Design](#responsive-and-accessible-design)
- [Security and Prototype Notice](#security-and-prototype-notice)
- [Limitations and Future Scope](#limitations-and-future-scope)
- [License](#license)

---

## Project Highlights

| Highlight | Description |
|:--|:--|
| One unified portal | Removes scattered notice boards, chats, and standalone service pages |
| Dual-role interface | Separate student and administrator journeys with route protection |
| Real-time demo tracking | Complaint, event, announcement, notification, and feedback state persists in the browser |
| Interactive campus navigation | Clickable building locations with route directions and facility details |
| Gemini-powered assistance | Uses campus knowledge and conversational history, with model fallback |
| Offline resilience | A built-in local knowledge engine continues answering common campus questions |
| Animated React interface | Route transitions, fade-in panels, hover lifts, typing indicators, modals, and status effects |
| Responsive layout | Desktop sidebar and mobile-friendly navigation with adaptive grids |

---

## Application Preview

The animated preview above represents the visual dashboard experience:

- A persistent navigation and profile shell
- Live campus counters and activity summaries
- Priority announcements
- Event discovery and registration state
- Campus activity charts
- Gemini AI quick access

The illustration is an animated SVG. The application itself uses React, CSS keyframes, transitions, cards, modals, and state-driven UI updates.

---

## Feature Matrix

### Student Features

| Module | Capabilities |
|:--|:--|
| Dashboard | Personalized greeting, complaint count, event count, unread notifications, registrations, recent activity |
| Announcements | Search/filter by category, priority status, dates, and detailed descriptions |
| Events | Browse by category, view details, register or cancel one-click |
| Facilities | Browse campus facilities, search, filter, and view opening hours/contact details |
| Campus Navigation | Interactive campus map and direction details starting from the Main Gate |
| Complaints | Create complaint, attach a filename, assign category and priority, filter and search |
| Complaint Tracking | Animated lifecycle: Submitted → Under Review → Assigned → In Progress → Resolved → Closed |
| FAQs | Expandable answers to common university questions |
| Gemini AI | Conversational campus assistant, suggested prompts, copy response, clear chat, model label |
| Feedback | Star rating, written feedback, category, and instant sentiment classification |
| Notifications | Read/unread notification center |

### Administrator Features

| Module | Capabilities |
|:--|:--|
| Admin Dashboard | Overview of complaints, announcements, events, feedback, and operational totals |
| Complaint Management | View all complaints and update the lifecycle status |
| Announcement Management | Create, edit, and delete campus announcements |
| Event Management | Add and manage scheduled campus events |
| Feedback Analytics | Review feedback and average ratings/sentiment breakdown |

---

## Technology Stack

| Area | Technology |
|:--|:--|
| Frontend | React 19 |
| Routing | React Router DOM 7 |
| Build and development | Vite 8 |
| Styling | Vanilla CSS, CSS variables, glassmorphism, keyframe animations |
| AI | Google Gemini Generative Language API |
| Local fallback | Custom JavaScript knowledge engine |
| Data storage | Browser `localStorage` |
| Code quality | Oxlint |
| Output format | Static single-page application |

---

## Architecture

```mermaid
flowchart LR
    U[Browser User] --> L[Landing and Login]
    L --> AR{Selected Role}

    AR -->|Student| S[Protected Student Routes]
    AR -->|Admin| A[Protected Admin Routes]

    S --> UI[React Pages and Components]
    A --> UI

    UI --> SEED[Seed JavaScript Data]
    UI --> LS[(Browser localStorage)]
    UI --> AI[Gemini Assistant Module]

    AI --> API[Gemini API]
    API -->|Success| RESP[Model Response]
    API -->|Unavailable or error| FALLBACK[Local Knowledge Engine]
    FALLBACK --> RESP
```

### State Flow

```text
React page
   -> loadData(key, seedData)
   -> local component state
   -> user interaction
   -> saveData(key, updatedData)
   -> localStorage
   -> next reload hydrates the same state
```

---

## Student Experience

### Dashboard

The dashboard provides:

- Personalized welcome message
- Quick actions for complaint submission, navigation, facilities, events, and AI
- Active complaint count
- Upcoming event count
- Unread alert count
- Registered event count
- Latest announcements
- Upcoming events
- Recent complaints

### Complaint Lifecycle

Every complaint receives a generated ID such as `CMP-1004`. The process moves through:

```text
Submitted
  -> Under Review
  -> Assigned
  -> In Progress
  -> Resolved
  -> Closed
```

Students can filter by category and status or search by complaint title/ID. Administrators can update status directly on the complaint card.

### Event Registration

Students can:

1. Search events
2. Filter by category
3. Open event details
4. Register or cancel registration
5. Receive an immediate toast confirmation

### Campus Navigation

The navigation module provides a visual campus map and destination information. Directions are generated from **Main Gate** to locations including academic blocks, library, innovation labs, medical centre, sports complex, hostel, and placement cell.

---

## Administrator Experience

Access `/admin` by selecting the Administrator role on the login page.

Administrators can:

- Review and update complaint status
- Create campus-wide announcements
- Add and maintain events
- Inspect submitted feedback
- View sentiment and star-rating summaries
- Navigate through the dedicated admin sidebar

The complaint, announcement, event, and feedback modules use the same persistent local data as their student-facing counterparts.

---

## Gemini AI Assistant

The assistant is defined in `src/utils/geminiAssistant.js`.

It creates a focused campus context containing:

- Facilities and operating hours
- Campus map and directions
- Upcoming events
- Announcements
- FAQs
- Complaint procedures
- Portal navigation guidance

When a Gemini model is unavailable, the system automatically tries the next configured model:

1. `gemini-flash-lite-latest`
2. `gemini-3.8-flash`
3. `gemini-3.7-flash`
4. `gemini-3.5-flash-lite`

If every API attempt fails, the local engine in `src/utils/assistantEngine.js` returns a campus-specific answer. This keeps the demo usable offline or without a valid API key.

The chat UI includes:

- Multi-turn conversation context
- Suggested follow-up questions
- Animated typing indicator
- Copy response button
- Clear chat action
- Model/source indicator
- Resilient error handling

---

## Routes

### Public Routes

| Route | Page |
|:--|:--|
| `/` | Landing page |
| `/login` | Demo role login |

### Student Routes

| Route | Page |
|:--|:--|
| `/dashboard` | Student dashboard |
| `/announcements` | Announcements |
| `/events` | Event discovery |
| `/facilities` | Facility directory |
| `/navigation` | Interactive campus navigation |
| `/complaints` | Complaint submission and tracking |
| `/faqs` | Frequently asked questions |
| `/assistant` | Gemini AI assistant |
| `/feedback` | Feedback and ratings |
| `/notifications` | Notification center |

### Administrator Routes

| Route | Page |
|:--|:--|
| `/admin` | Admin dashboard |
| `/admin/complaints` | Complaint management |
| `/admin/announcements` | Announcement management |
| `/admin/events` | Event management |
| `/admin/feedback` | Feedback analytics |

Unknown URLs use the friendly `NotFound` page.

---

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A modern browser

### Installation

```bash
# Navigate to the project
cd smart-campus-assistant

# Install dependencies
npm install
```

### Start Development

```bash
npm run dev
```

Open:

```text
http://localhost:5173/
```

Vite will print the exact available URL in the terminal.

### Production Build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

---

## Demo Accounts

This project uses demonstration authentication, not a real login service.

1. Open `/login`.
2. Enter an optional display name.
3. Choose a role:

| Role | Behavior |
|:--|:--|
| Student | Opens `/dashboard` and student navigation |
| Administrator | Opens `/admin` and administrator navigation |

No password or network account is required. The selected role and name are stored in `localStorage` under `campusSession`.

---

## Environment Configuration

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

The key is read by Vite at build/start time. Restart the development server after changing environment values.

> Never commit real production keys or credentials. A local/demo key should be restricted and rotated if it is accidentally published.

### Optional Setup

PowerShell:

```powershell
Copy-Item .env.example .env
```

Then edit `.env` and replace the placeholder value.

The project can still run without Gemini. In that case, the local knowledge engine supplies fallback responses.

---

## Available Scripts

| Command | Purpose |
|:--|:--|
| `npm run dev` | Start Vite development server |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint static analysis |

Recommended validation after changes:

```bash
npm run lint
npm run build
```

---

## Data and Persistence

The application uses browser `localStorage` for this front-end demonstration.

| Storage Key | Content |
|:--|:--|
| `campusSession` | Selected role, display name, login timestamp |
| `campusAnnouncements` | Announcements and administrative edits |
| `campusEvents` | Events and registration status |
| `campusComplaints` | Submitted complaints and status updates |
| `campusComplaintsNextId` | Next sequential complaint ID |
| `campusFacilities` | Facility-related state |
| `campusFeedback` | Feedback submissions and ratings |
| `campusNotifications` | Notification read/unread state |

Seed data is initialized lazily through `src/utils/storage.js`.

To reset the demo, open browser DevTools and remove the project’s `campus*` local-storage keys, or clear site data.

---

## Project Structure

```text
smart-campus-assistant/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── project-preview.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── AdminRoute.jsx
│   │   ├── AnnouncementCard.jsx
│   │   ├── CampusMap.jsx
│   │   ├── ComplaintCard.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── ...
│   ├── data/
│   │   ├── announcements.js
│   │   ├── campusData.js
│   │   ├── complaints.js
│   │   ├── events.js
│   │   ├── facilities.js
│   │   ├── faqs.js
│   │   ├── feedback.js
│   │   └── notifications.js
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── Assistant.jsx
│   │   ├── Complaints.jsx
│   │   └── ...
│   ├── utils/
│   │   ├── assistantEngine.js
│   │   ├── auth.js
│   │   ├── geminiAssistant.js
│   │   ├── sentimentEngine.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

---

## User Journey

```mermaid
journey
    title Smart Campus Student Journey
    section Discover
      Open the landing page: 5: Student
      Log in as a student: 5: Student
      View campus overview: 5: Student
    section Act
      Explore events: 4: Student
      Register for an event: 5: Student
      Submit a complaint: 4: Student
    section Track
      Search complaint status: 5: Student
      Review resolution stages: 5: Student
    section Get Help
      Ask the AI assistant: 5: Student
      Find navigation directions: 5: Student
      Submit feedback: 4: Student
```

---

## Responsive and Accessible Design

- Desktop sidebar navigation
- Mobile navigation with a hamburger control
- Adaptive statistics and content grids
- Semantic route and section structure
- Keyboard-operable demo role cards
- Visible labels and form controls
- Clear status and priority badges
- Modal close controls
- Reduced motion compatibility for the preview

The interface uses CSS breakpoints and reusable design tokens for colors, shadows, spacing, and transitions.

---

## Security and Prototype Notice

This repository is a front-end academic prototype.

- Authentication is simulated in `localStorage`.
- It does not validate real passwords.
- It does not provide server-side authorization.
- It should not be used as production security infrastructure.
- Campus data is local to one browser and is not synchronized across users or devices.
- File attachment fields store filenames, not uploaded file content.
- API configuration must be reviewed before deployment.
- A real production system should add backend authentication, authorization, validation, encrypted storage, server-side database access, audit logs, rate limiting, and secret management.

---

## Limitations and Future Scope

Potential next-phase enhancements:

- Real authentication and role-based authorization
- PostgreSQL/MongoDB or another server database
- REST or GraphQL backend API
- Real-time complaint and notification updates
- Secure file and image uploads
- Campus calendar and timetable integration
- Push notifications
- Production Gemini backend proxy
- Accessibility and multilingual support
- Unit, integration, and end-to-end testing
- Deployment analytics and monitoring
- Live campus map/geolocation

---

## License

Developed for academic and demonstration purposes as a Smart Campus customer-experience project.

Check your institution’s policies before using project source, university branding, campus data, or API assets outside an educational environment.

---

<div align="center">

### Built to make campus information and services easier to find

**React 19 · Vite 8 · React Router 7 · Google Gemini · localStorage**

</div>
