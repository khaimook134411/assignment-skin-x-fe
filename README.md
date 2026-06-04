# Assignment SkinX — Frontend

Next.js 16 frontend for the SkinX assignment project.

## Tech Stack

- **Next.js** 16.2.7 (App Router)
- **React** 19
- **TypeScript** 5
- **Tailwind CSS** 4
- **Axios** — HTTP client
- **SweetAlert2** — alerts & dialogs
- **Tabler Icons** — icon library

## Prerequisites

- Node.js 18+
- npm

## Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd assignment-skin-x-fe
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example below and create a `.env` file at the project root:

```env
# For local development (connect to local backend)
NEXT_PUBLIC_API_URL=http://localhost:9000/api

# For production backend
# NEXT_PUBLIC_API_URL=https://assignment-skin-x-be-production.up.railway.app/api
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Start production server (requires build first) |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/           # Next.js App Router pages and layouts
lib/           # Shared utilities and API clients
public/        # Static assets
```
