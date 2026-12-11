# Molla Derbew — Portfolio

A responsive React portfolio with a separate Express API for the portfolio Q&A assistant. The assistant's API key is only used by the backend and is never sent to the browser.

## Requirements

- Node.js 22 or newer
- npm
- A Google Gemini API key to enable the chat assistant

## Run locally

1. Install frontend dependencies:

   ```powershell
   cd frontend
   npm install
   ```

2. Install backend dependencies and create its local environment file:

   ```powershell
   cd ..\backend
   npm install
   if (!(Test-Path .env)) { Copy-Item .env.example .env }
   ```

3. Edit `backend/.env` and set `GEMINI_API_KEY`. `GEMINI_MODEL` is optional and defaults to `gemini-3.8-flash`.

4. In one terminal, start the API:

   ```powershell
   cd backend
   npm run dev
   ```

5. In a second terminal, start the frontend:

   ```powershell
   cd frontend
   npm run dev
   ```

   Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The API is available at `http://localhost:5000`; its health endpoint is `http://localhost:5000/api/health`.

The chat widget displays instructions to start the backend and configure its key if the API is offline or unconfigured. The rest of the portfolio works without an API key. In development, Vite proxies `/api` requests to `http://localhost:5000`.

## Configuration

Backend settings live in `backend/.env`:

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | Express listening port | `5000` |
| `FRONTEND_ORIGIN` | Comma-separated allowed frontend origins (origins only, no paths); Vercel deployments are also accepted | Local origins and the existing Vercel portfolio |
| `GEMINI_API_KEY` | Server-side Google AI Studio API key used by the chat endpoint | Required for chat |
| `GEMINI_MODEL` | Gemini model identifier | `gemini-3.8-flash` |

For a deployed frontend, set `VITE_API_URL` in the frontend build environment to the backend base URL (for example `https://your-api.onrender.com`, without a trailing slash). The optional `frontend/.env.example` documents this setting. If it is unset, the frontend uses `/api`; Vite proxies this path to localhost during development, and production requires a same-origin API proxy.

The API validates message size and conversation history, applies a per-IP rate limit, and enables browser CORS for configured origins and Vercel deployments. Do not commit `.env` or put `GEMINI_API_KEY` in a `VITE_` variable. The backend example contains placeholders only. Rotate any credentials that may have been used from earlier environment examples.

## Deployment

### Frontend on Vercel

1. Import the repository and set the project root to `frontend`.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. Add `VITE_API_URL` with the public URL of your deployed backend.

### Backend on Render

1. In Render, create a Blueprint from this repository. The root `render.yaml` configures the API service, health check, and production environment.
2. Enter `GEMINI_API_KEY` when Render prompts for it. Keep this key in Render only; do not add it to the frontend.
3. After the service is live, verify its `/api/health` endpoint returns `{"status":"ok"}`.
4. Set the Vercel `VITE_API_URL` environment variable to the Render service's base URL (without a trailing slash), then redeploy the frontend.

The original portfolio images and social icons are preserved under `frontend/public/assets/`.

