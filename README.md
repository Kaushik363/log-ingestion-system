# LogSense

Log ingestion and querying tool built for a take-home assignment. You can push logs to it via API and then search/filter them in the browser.

---

## Stack

Backend is Node + Express with Socket.IO. Frontend is React via Vite. Logs get stored in a flat JSON file — no database, that was a requirement. Docker setup included.

---

## Getting started

You'll need Node 20+ and npm.

**Backend**
```bash
cd backend
npm install
npm run dev
# runs on port 3000
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
# runs on port 5173
```

**Docker (runs everything together)**
```bash
docker-compose up --build
# frontend → localhost:8080
# backend → localhost:3000
```

---

## Sending a log

```bash
curl -X POST http://localhost:3000/logs \
  -H "Content-Type: application/json" \
  -d '{
    "level": "error",
    "message": "Database connection failed",
    "resourceId": "server-1234",
    "timestamp": "2024-03-01T08:00:00Z",
    "traceId": "abc-xyz-123",
    "spanId": "span-456",
    "commit": "5e5342f",
    "metadata": { "parentResourceId": "server-5678" }
  }'
```

`level` must be one of: `error`, `warn`, `info`, `debug`. All 8 fields are required — you'll get a 400 with a specific error message if something's missing or wrong.

GET /logs supports query params: `level`, `message`, `resourceId`, `timestamp_start`, `timestamp_end`, `traceId`, `spanId`, `commit`. Stack as many as you want, they combine with AND logic.

---

## A few things worth mentioning

The JSON file storage was the most interesting constraint. Since there's no DB, all the filtering happens in memory on the array after reading the file. I wrote a `buildFilterFn` that takes the query params and returns a filter function — cleaner than a long chain of if/else inside the route handler.

For writes I went with an atomic pattern: write to a `.tmp` file first, then rename it over the real file. Rename is atomic at the OS level so if the process crashes mid-write you don't end up with a half-written JSON file.

Socket.IO shares the same HTTP server as Express rather than running on a separate port. The `io` instance lives on the Express app object so the route handler can grab it with `req.app.get("io")` and emit events without any circular import headaches.

For the frontend date filtering I ended up splitting the datetime input into separate date and time fields. The native `datetime-local` input requires both date and time to be set before it fires onChange in some browsers which made date-only filtering not work. Separate inputs with sensible defaults (midnight for start, 23:59 for end) fixed it.

Used `crypto.randomUUID()` for log IDs instead of the uuid package — it's built into Node so one less dependency.

One assumption I made: `resourceId` filtering is case-insensitive even though the spec only explicitly said that for message search. Seemed like the right call for usability.

---

## Repo structure

```
log-system/
├── backend/
│   ├── src/
│   │   ├── routes/        # express route handlers
│   │   ├── middleware/    # request validation
│   │   └── utils/         # file read/write helpers
│   └── index.js
├── frontend/
│   ├── src/
│   │   ├── components/    # ui components
│   │   ├── hooks/         # socket.io hook
│   │   ├── services/      # api calls
│   │   └── utils/         # color maps, formatters
│   └── ...
└── docker-compose.yml
```