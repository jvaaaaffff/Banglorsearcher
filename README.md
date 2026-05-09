# Banglor Searcher

Banglor Searcher is split into two independent apps:

- `frontend/` for the Vite React UI
- `backend/` for the Express REST API

The frontend talks to the backend over `/api` using a local proxy during development.

## Run Locally

### Prerequisites

- Node.js

### Install Dependencies

Run this in each folder once:

```bash
cd backend
npm install

cd ../frontend
npm install
```

### Start the Backend

```bash
cd backend
npm run start
```

### Start the Frontend

```bash
cd frontend
npm run dev
```

## Notes

- The app uses REST API calls between frontend and backend.
