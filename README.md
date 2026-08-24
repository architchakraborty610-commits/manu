# Wing-to-Guard

Fullstack repository setup for Wing-to-Guard application based on React (Vite) and Node.js (Express).

## Getting Started

### Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file with `MONGO_URI` and `PORT`.
4. `npm run dev`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Deploy the frontend to Netlify

This repository includes a `netlify.toml` configured for the Vite frontend.

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, choose **Add new site** > **Import an existing project**.
3. Select the repository and deploy with the detected settings:
	- Base directory: `frontend`
	- Build command: `npm run build`
	- Publish directory: `dist`
4. If the backend is hosted separately, add this environment variable in Netlify:
	- `VITE_API_URL`: the public URL of the Express backend, without a trailing slash
5. Trigger a new deploy.

The frontend uses simulated guard data when `VITE_API_URL` is not set or the API is unavailable. Netlify hosts the frontend only; deploy the Express backend and MongoDB separately when live data is required.
