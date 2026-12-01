# PostFlow - Posts Management Dashboard

PostFlow is a responsive posts management dashboard built for the ATOD Technologies Full Stack Developer technical assessment.

## Features

- Fetches posts from JSONPlaceholder
- Responsive desktop, tablet, and mobile dashboard shell
- Paginated posts table with 10 posts per page
- Title search with pagination reset
- Accessible create-post modal
- Formik and Yup form validation
- React Query cache updates after successful creation
- Loading skeleton, error/retry, empty, success, and not-found search states
- Post details modal
- Light and dark themes
- Keyboard-accessible modal behavior and focus management

## Technology Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS
- TanStack React Query
- Axios
- Formik
- Yup
- Lucide React

## Project Structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    dashboard-shell.tsx
    toast.tsx
  features/posts/
    api/postsApi.ts
    components/
    hooks/usePosts.ts
    types/post.ts
    validation/createPostSchema.ts
  providers/query-provider.tsx
```

## Installation

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Development and Verification Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## API Endpoints

The shared Axios instance uses `https://jsonplaceholder.typicode.com`.

- `GET /posts`
- `GET /posts/:id`
- `POST /posts`

The API has no authentication requirements.

## React Query Cache Behavior

The posts query uses `["posts"]` as its query key. On a successful mutation, `useCreatePost` uses `queryClient.setQueryData` to prepend the returned post to the existing cached array. This makes the created post immediately visible without refetching.

JSONPlaceholder is a simulated API: a successful `POST /posts` returns ID 101, but the record is not permanently persisted. The cache update is therefore necessary and intentional. Reloading the page correctly fetches the original remote dataset.

## Main Architectural Decisions

- API communication is isolated in `src/features/posts/api/postsApi.ts`.
- React Query hooks are separated from UI components.
- Form validation is isolated in `createPostSchema.ts`.
- Dashboard shell, table, pagination, states, modal, and toast are reusable components.
- Client-side pagination operates on the fetched dataset.
- Search resets pagination to page one.
- Dark mode preference is persisted in local storage.

## Assumptions

- JSONPlaceholder is used as the required public API.
- Newly created posts receive simulated ID 101.
- Pagination is intentionally client-side at 10 posts per page.
- No edit or delete behavior was added.

## Vercel Deployment

No backend or environment variables are required.

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Select Next.js as the framework.
4. Leave the build command as `npm run build`.
5. Deploy.

This project has not been deployed; deployment is ready for manual Vercel setup.

## Screenshots

Screenshots can be added here after manually previewing the application.

## Possible Improvements

- Add Vitest and React Testing Library coverage
- Add server-side pagination if the API supports it
- Add persisted filter state
- Add a complete account/settings area
- Add end-to-end Playwright tests
