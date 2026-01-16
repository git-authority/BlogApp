# BlogApp

A blog application built as part of a frontend assignment using **React + TypeScript**, **TanStack Query**, **Tailwind CSS**, **shadcn/ui**, and **JSON Server**.

The application allows users to view blogs, read blog details, and create new blog posts using a mock backend.

---

##  Tech Stack

- **React (Vite) + TypeScript**
- **TanStack Query** – server state & data fetching
- **Tailwind CSS** – styling
- **shadcn/ui** – reusable UI components
- **JSON Server** – mock backend API

---

##  Features

- View all blogs
- View blog details
- Create a new blog
- Loading states with skeletons
- Error handling
- Clean and responsive UI

---

##  Project Structure

```txt
src/
 ├─ api/            # API calls
 ├─ components/     # UI and blog components
 ├─ hooks/          # Custom hooks (TanStack Query)
 ├─ pages/          # Page-level components
 ├─ types/          # TypeScript types
 ├─ lib/            # Utilities
 ├─ App.tsx
 └─ main.tsx
```

---

## API Endpoints (JSON Server)

| Method | Endpoint      | Description           |
|--------|---------------|-----------------------|
| GET    | `/blogs`      | Get all blogs         |
| GET    | `/blogs/:id`  | Get blog by ID        |
| POST   | `/blogs`      | Create a new blog     |

---

##  Getting Started


### Clone the Repository

```bash
git clone https://github.com/git-authority/BlogApp.git

cd BlogApp
```
### Prerequisites
- Node.js (v18+)
- npm

### Installation
```bash
npm install
```

### Start JSON Server (Backend)

```bash
npx json-server --watch db.json --port 3001
```

Runs at: http://localhost:3001

### Start Development Server

```bash
npm run dev
```

Runs at: http://localhost:5173

