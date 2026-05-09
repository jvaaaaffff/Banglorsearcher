# Backend

This directory contains the Express REST API for Banglor Searcher.

## Prerequisites

- Node.js

## Installation

```bash
npm install
```

## Start the Server

```bash
npm run start
```

The API runs at `http://localhost:3000`.

## Available Endpoints

- `GET /api/health` returns a basic health check response
- `GET /api/locations` returns the full locations dataset
- `GET /api/locations/search` filters locations by query parameters

## Notes

- This service is independent of AI Studio and Gemini.
- It is intended to be consumed by the frontend through REST requests.
