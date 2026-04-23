# Chat Application (FastAPI + React + WebSocket)

A real-time chat application with a FastAPI WebSocket backend and a React (Vite) frontend.

The project currently provides a single global chat room where every connected client receives every message.

## Tech Stack

- Backend: FastAPI, Uvicorn, WebSockets
- Frontend: React 19, Vite 8, CSS Modules
- Language: Python, JavaScript

## Project Structure

```text
Chat_Application/
  backend/
    app/
      main.py                 # FastAPI app + WebSocket endpoint
      websocket/
        manager.py            # Connection manager for active clients
    requirements.txt
    myenv/                    # Existing local virtual environment

  frontend/
    chat-application/
      src/
        App.jsx               # Root UI + WebSocket URL wiring
        hooks/useWebSocket.js # Client WebSocket lifecycle and messaging
        components/           # Sidebar, header, message list, input, item
      package.json
```

## How It Works

### Backend flow

1. A client connects to `ws://<host>:<port>/ws`.
2. The server accepts the socket and stores it in `active_connections`.
3. When any client sends text, the backend broadcasts that same text to all connected clients.
4. On disconnect, the connection is removed from `active_connections`.

### Frontend flow

1. The app opens a WebSocket connection using `VITE_WS_URL` (fallback: `ws://127.0.0.1:8000/ws`).
2. Sending a message performs an optimistic local render (`sender: 'me'`).
3. The backend echoes that message back as a broadcast; incoming messages are rendered as `sender: 'other'`.

Note: Because of optimistic rendering + server broadcast, the sender can see the same text twice in the current implementation.

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm 9+

## Quick Start

### 1. Start the backend

Open a terminal in `backend/`.

#### PowerShell (Windows)

```powershell
cd backend
.\myenv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

#### Bash (macOS/Linux)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend will be available at:

- HTTP health/root route: `http://127.0.0.1:8000/`
- WebSocket endpoint: `ws://127.0.0.1:8000/ws`

### 2. Start the frontend

Open a second terminal in `frontend/chat-application/`.

```bash
cd frontend/chat-application
npm install
npm run dev
```

Vite will print a local URL (typically `http://127.0.0.1:5173` or `http://localhost:5173`).

## Configuration

The frontend reads the WebSocket URL from Vite environment variables:

- Variable: `VITE_WS_URL`
- Default if missing: `ws://127.0.0.1:8000/ws`

Create `frontend/chat-application/.env` if you want a custom value:

```env
VITE_WS_URL=ws://127.0.0.1:8000/ws
```

For LAN testing from another device, set host values appropriately (for example, use your machine IP in both backend bind and `VITE_WS_URL`).

## Available Scripts

From `frontend/chat-application/`:

- `npm run dev`: Start development server
- `npm run build`: Create production build
- `npm run preview`: Preview production build locally
- `npm run lint`: Run ESLint

Backend is run via Uvicorn command:

- `uvicorn app.main:app --reload`: Start FastAPI app in reload mode

## API and Socket Contract

### HTTP

- `GET /`
  - Response:

```json
{ "Hello": "World" }
```

### WebSocket

- Endpoint: `/ws`
- Inbound frame: plain text message (string)
- Outbound frame: same plain text broadcast to all active clients

No authentication, rooming, or structured JSON payloads are implemented yet.

## Current Features

- Real-time broadcast messaging across connected clients
- Connection lifecycle handling (connect/disconnect)
- Chat-style UI with sidebar, header, message list, and input
- Auto-scroll to latest message
- Enter-to-send behavior in message input

## Known Limitations

- No user identity; all inbound broadcasts appear as `other`
- Sender may see duplicates (optimistic local message + echoed broadcast)
- No persistence; messages are in-memory only
- Single global room only
- No authentication or authorization
- No reconnect/backoff strategy for dropped socket connections

## Development Notes

- Backend connection state is in memory (`ConnectionManager.active_connections`); restarting the server drops all sessions.
- Frontend uses CSS variables and CSS Modules for styling.
- `myenv/` already exists in the repository, but creating a fresh local environment is recommended for reproducibility in shared/team workflows.

## Troubleshooting

### Frontend cannot connect to WebSocket

- Confirm backend is running on `127.0.0.1:8000`.
- Verify `VITE_WS_URL` points to the correct `/ws` endpoint.
- Open browser devtools and check network/websocket errors.

### CORS confusion

This app uses WebSockets for chat traffic. If you later add REST APIs called from the browser and hit cross-origin issues, add FastAPI CORS middleware for those HTTP routes.

### Port already in use

- Change backend port:

```bash
uvicorn app.main:app --reload --port 8001
```

- Then update frontend `.env`:

```env
VITE_WS_URL=ws://127.0.0.1:8001/ws
```

## Suggested Next Improvements

1. Use structured JSON messages with fields like `id`, `senderId`, `roomId`, `timestamp`, `type`.
2. Add nickname/user identity and exclude self-echo duplicates cleanly.
3. Add reconnect logic and connection status indicator in UI.
4. Introduce rooms/channels and private chats.
5. Persist messages (PostgreSQL/Redis) and load chat history.
6. Add tests for backend WebSocket manager and frontend hook behavior.
7. Add Docker Compose for one-command local startup.

## License

No license file is currently defined in this repository. Add one if this project will be shared publicly.
## Contributors

| Name | Role | GitHub |
|------|------|--------|
| Rudraksh Sachdev | Developer | [@Rudrakshsachdev](https://github.com/Rudrakshsachdev) |
| Ravi Sherawat | Tester | [@ravisherawat](https://github.com/ravisherawat) |