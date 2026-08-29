# PetFinder MVP

PetFinder is a MERN lost-and-found, pet identity, community, rescue, and adoption web app for Delhi NCR, Bengaluru, and Mumbai. This build keeps the stack deployable with a Vercel frontend, a Render backend, MongoDB, Leaflet map markers, Socket.io alerts, and basic machine-learning style matching implemented in Node.

## Run Locally

1. Install JavaScript dependencies:
   `npm run install:all`
2. Create `backend/.env` from `backend/.env.example`.
3. Start MongoDB locally or set `MONGO_URI` to Atlas.
4. Start the app:
   `npm run dev`

Frontend: `http://localhost:5173`
Backend API: `http://localhost:5000`
## Deploy

### Frontend on Vercel

1. Import the project in Vercel.
2. Set the frontend root directory to `frontend`.
3. Add `VITE_API_BASE=https://your-render-backend.onrender.com/api`.
4. Build command: `npm run build`.
5. Output directory: `dist`.

### Backend on Render

1. Push the repository to GitHub.
2. Create a Render Web Service or use the included `render.yaml`.
3. Set root directory to `backend`.
4. Build command: `npm install`.
5. Start command: `npm start`.
6. Add environment variables `MONGO_URI` and `JWT_SECRET`.

## Notes

The basic ML scorer is a Node module in `backend/ml/basicMatcher.js`. It uses weighted matching on pet type, breed, colour, size, image signature, and distance. It is intentionally simple and MERN-friendly for an MVP.
