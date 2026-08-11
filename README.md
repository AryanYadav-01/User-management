# Directory — User Management App (JavaScript)

A CRUD application for managing users, built with React (plain JavaScript,
no TypeScript) and React Router, backed by the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/) fake REST API.

## Features

- **Fetch users** — loads the user list from `GET /users` and displays each
  one in a responsive card grid (name, username, email, phone, city).
- **Create user** — a form posts to `POST /users`; the response is merged
  into the local list so the new user immediately shows up and is viewable/editable.
- **Update user** — each user has an Edit view pre-filled with their data;
  saving sends a `PUT /users/:id` request.
- **Delete user** — a confirmation dialog guards a `DELETE /users/:id` request.
- **Routing** — `react-router` powers a home view (`/`), a detail view
  (`/users/:id`), a create view (`/users/new`), and an edit view (`/users/:id/edit`).
- **Responsive, styled UI** — a custom design system (see `src/index.css` /
  `src/App.css`) with a card grid on desktop that collapses to a single
  column on mobile.
- **Error handling** — failed requests surface as toast notifications and
  inline error banners with a retry action, instead of failing silently.
- **Loading states** — skeleton placeholders are shown while the initial
  fetch is in progress.
- **Client-side validation** — the create/edit form validates required
  fields and email/phone formats before submitting.

### Why the list updates on Create/Update/Delete

JSONPlaceholder is a *fake* REST API — it accepts POST/PUT/DELETE requests
and returns a realistic response, but nothing is actually persisted on the
server (a POST always "succeeds" with a canned response, and the list you
fetch afterwards never actually changes). To make the CRUD flows behave
like a real app, `UsersContext` still makes the real network request (so a
genuine network failure still surfaces as an error) but treats a
successful response as the new source of truth for local state. This is
called out in code comments in `src/context/UsersContext.jsx` and
`src/api/users.js`.

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Other scripts

```bash
npm run build     # build for production into dist/
npm run preview   # preview the production build locally
npm run lint      # lint the project
```

## Project structure

```
src/
  api/users.js           # fetch wrappers around the JSONPlaceholder API
  components/             # Avatar, UserCard, UserForm, ConfirmDialog, etc.
  context/                 # UsersContext (data + CRUD) and ToastContext (notifications)
  pages/                   # HomePage, UserDetailPage, NewUserPage, EditUserPage, NotFoundPage
  types.js                 # shared form-data helpers
```

Every file is plain `.js` / `.jsx` — no type annotations, no build step
beyond standard Vite/Babel JSX compilation.

## Deployment

This is a static Vite build, so it deploys to Vercel or Netlify with no
configuration beyond the build command:

- **Build command:** `npm run build`
- **Output directory:** `dist`

`vercel.json` and `public/_redirects` are already included so client-side
routes (e.g. `/users/3`) don't 404 on a hard refresh.

### Vercel

```bash
npm install -g vercel
vercel
```

Or import the GitHub repo directly at [vercel.com/new](https://vercel.com/new).

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --build
```

Or drag-and-drop the `dist/` folder at [app.netlify.com/drop](https://app.netlify.com/drop),
or connect the GitHub repo with build command `npm run build` and publish
directory `dist`.

## Publishing to GitHub

```bash
git init
git add .
git commit -m "User management CRUD app"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
