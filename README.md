# Real Estate Platform — React Frontend

A production-ready React frontend for a real estate listing platform, built with **Vite**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**. Designed to connect to an Express + MongoDB backend via REST API.

## Features

- 🏠 Property listings with search, filters & pagination
- 🖼️ Image gallery on property details
- 🔐 JWT-based auth (login / register)
- 👤 User dashboard with stats
- 🛡️ Admin dashboard (user & property management)
- 📱 Fully responsive design
- 💬 WhatsApp contact button
- ❤️ Favorites with local persistence

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18 + TypeScript |
| Bundler | Vite |
| Styling | Tailwind CSS + shadcn/ui |
| State | React Context + TanStack Query |
| HTTP | Axios |
| Routing | React Router v6 |
| Animations | Framer Motion |

## Getting Started

### Prerequisites

- Node.js ≥ 18 (or Bun)
- npm / yarn / bun

### Installation

```bash
# 1. Clone the repository
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>

# 2. Install dependencies
npm install

# 3. Copy the environment template
cp .env.example .env

# 4. Edit .env and set your API base URL
#    VITE_API_BASE_URL=http://localhost:5000/api

# 5. Start the dev server
npm run dev
```

The app will be available at **http://localhost:8080**.

## Project Structure

```
src/
├── assets/          # Static images
├── components/      # Reusable UI components
│   └── ui/          # shadcn/ui primitives
├── context/         # React Context providers (Auth, Property)
├── data/            # Static/mock data
├── hooks/           # Custom React hooks
├── lib/             # Utility functions
├── pages/           # Route-level page components
├── services/        # Axios API service layer
│   ├── api.ts       # Base Axios instance + interceptors
│   ├── authService.ts
│   ├── propertyService.ts
│   ├── inquiryService.ts
│   └── adminService.ts
└── main.tsx         # App entry point
```

## API Expectations

This frontend expects a REST API at `VITE_API_BASE_URL` with the following endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | Login (email, password) → token + user |
| POST | `/auth/register` | Register (name, email, password) → token + user |
| GET | `/auth/me` | Get current user profile |
| PUT | `/auth/me` | Update profile |
| GET | `/properties` | List properties (query params: search, type, minPrice, maxPrice, beds, baths, page, limit, sort) |
| GET | `/properties/:id` | Get single property |
| POST | `/properties` | Create property (multipart/form-data) |
| PUT | `/properties/:id` | Update property (multipart/form-data) |
| DELETE | `/properties/:id` | Delete property |
| POST | `/properties/:id/favorite` | Toggle favorite |
| PUT | `/properties/:id/approve` | Admin: approve property |
| PUT | `/properties/:id/reject` | Admin: reject property |
| POST | `/inquiries` | Submit inquiry |
| GET | `/admin/stats` | Admin: dashboard stats |
| GET | `/admin/users` | Admin: list users |
| DELETE | `/admin/users/:id` | Admin: delete user |

## Building for Production

```bash
npm run build
```

Output is in the `dist/` folder — deploy to any static host (Vercel, Netlify, etc.).

## License

MIT
