# Vinyl Shelf

A small React app for keeping track of a personal vinyl record collection.
Users can register, log in, and add records to their own shelf. Each record
has a title, artist, year, genre, cover image, rating and notes.

Data is served by a local JSON Server that acts as the REST API.

## Stack

- React 18 + Vite
- React Router v6
- Axios
- JSON Server (fake REST backend)

## Running locally

Install dependencies:

```
npm install
```

Start the API (port 4000) and the front-end (port 5173) in two terminals:

```
npm run server
```

```
npm run dev
```

Then open http://localhost:5173

There is a seeded demo account:

- Email: `demo@vinyl.local`
- Password: `demo123`

## Project layout

```
src/
  api/          axios instance
  context/      auth context + provider
  hooks/        custom hooks (useRecords)
  components/   navbar, record card, protected route
  pages/        home, login, register, collection, detail, add, edit, 404
db.json         seed data for json-server
```

## Notes

- Passwords are stored in plain text in db.json. This is fine for a local
  classroom demo; do not deploy this as-is.
- The "logged in" user is kept in localStorage under `vs_user`.
- Record covers are loaded by URL. Wikimedia / Discogs links work well.
