# PostFlow

**PostFlow** is a responsive posts management dashboard built with Next.js, React, and TypeScript. It uses JSONPlaceholder for data and provides a polished interface for browsing, searching, viewing, and creating posts.

## Features

- Browse posts in a responsive, paginated table
- Search posts by title with automatic page reset
- View complete post details in an accessible modal
- Create posts with Formik and Yup validation
- Add newly created posts to the React Query cache
- Display loading, error, empty, and no-results states
- Use light or dark mode with persisted theme preference
- Navigate with keyboard-friendly controls and responsive mobile menus

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- TanStack React Query
- Axios
- Formik and Yup
- Lucide React

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env.local
```

Configure the API base URL:

```env
NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com
```

If `NEXT_PUBLIC_API_BASE_URL` is not set, the application falls back to `https://jsonplaceholder.typicode.com`.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run TypeScript type checking |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |

## API

The shared Axios client is configured in `src/lib/api-client.ts`. API operations are defined in `src/features/posts/api/postsApi.ts`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/posts` | Fetch all posts |
| `GET` | `/posts/:id` | Fetch a single post |
| `POST` | `/posts` | Create a post |

No authentication is required.

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── dashboard-shell.tsx
│   ├── toast.tsx
│   └── ui/
├── features/posts/
│   ├── api/
│   ├── components/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   └── validation/
├── lib/
└── providers/
```

## Data and Cache Behavior

Posts are fetched once and cached with the `["posts"]` React Query key.

JSONPlaceholder does not persist newly created records. After a successful `POST`, the dashboard inserts the returned post into the local cache so it appears immediately without refetching. Locally created posts are assigned a unique client-side ID when needed.

## Deployment

The project is deployed Vercel, it is available at: https://post-flow-gamma.vercel.app/

## Testing

Automated unit or end-to-end test coverage is not currently configured.
