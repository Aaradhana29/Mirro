# Mirro architecture

Current: React/Vite client, Express API, MongoDB/Mongoose. Redis is provisioned locally but not yet integrated.

Required next services:
1. Hocuspocus/Yjs WebSocket service for shared CRDT documents and presence.
2. Persistence adapter storing incremental Yjs updates and periodic snapshots in MongoDB.
3. IndexedDB client persistence for offline edits and reconnect merge.
4. BullMQ AI worker using Redis for async clustering, diagram generation and summaries.
5. Comments/mentions/notifications and version restore.
6. Evaluation endpoints whose REST mutations update the exact same Yjs document used by browsers.

Conflict model: represent each board object as a Yjs shared map with independent fields. Yjs merges concurrent updates. AI edits must be applied as grouped CRDT transactions; shared undo requires an explicit inverse transaction, not merely a local UndoManager.

The current canvas is a UI prototype and local React Flow state, not realtime collaborative yet.
