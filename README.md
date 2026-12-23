# Mirro — assignment starter

This ZIP provides a runnable React/Vite + Express + MongoDB foundation.

## Included now
- React Flow canvas prototype: sticky-note-like nodes, shapes, connectors, pan/zoom controls.
- Express API with MongoDB/Mongoose.
- Registration, login and authenticated `/api/auth/me`.
- Workspace creation/listing and owner-controlled member invitations.
- Board creation/list/read/update/delete with workspace role checks.
- Docker Compose for local MongoDB and Redis.

## Not yet complete — do not claim these as implemented
- Yjs/Hocuspocus CRDT sync and live cursors.
- REST object evaluation hooks wired through the same Yjs document.
- Offline IndexedDB updates and reconnect merge.
- Snapshot compaction, version history and restore.
- Comments, mentions and notifications.
- Async AI clustering, text-to-diagram and board summary.
- Shared undo for AI edits, Redis multi-instance realtime, exports and bonus features.

These remain required implementation work for the competition. The UI canvas is currently local-only.

## Setup
1. Copy `.env.example` to `server/.env`.
2. Set `MONGODB_URI` to your Atlas connection string and `JWT_SECRET` to a long random secret.
3. From the root run `npm install`.
4. Start MongoDB locally (`docker compose up -d`) or use Atlas.
5. Run `npm run dev`.
6. Open http://localhost:5173 and test API at http://localhost:5000/api/health.

Never commit `.env` or secrets. The current API has not yet implemented `/api/eval/session` or the required board-object test hooks.
