# PetFinder Code Details

## Frontend

The frontend lives in `frontend/` and is built with React, Vite, Leaflet, and lucide-react icons. It is ready for Vercel deployment with `frontend/vercel.json`.

- `src/main.jsx` contains the application state, page navigation, report form, pet cards, adoption hub, community posts, rescue workflow, lost-and-found map, digital identity details, and local match-score preview.
- `src/styles.css` defines the soft light theme: sky blue actions, coral lost-pet alerts, mint adoption badges, white cards, and a warm cream background.
- The Leaflet map renders lost pet reports as coral markers and sighting reports as blue markers. Clicking a sighting card calculates likely matches against open lost reports.

## Backend

The backend lives in `backend/` and is an Express API with MongoDB models.

- `server.js` configures Express, CORS, JSON parsing, Socket.io alert events, MongoDB connection, and route mounting.
- `models/Pet.js` stores lost, found, and adoptable pet profiles.
- `models/Sighting.js` stores public sighting reports with location and appearance fields.
- `controllers/petController.js` lists and creates pet reports. It includes demo fallback data so the app remains usable when MongoDB is not running.
- `controllers/sightingController.js` lists and creates sightings, then emits live Socket.io updates.
- `controllers/matchController.js` calls the local Node basic matcher and returns ranked sighting probabilities.

## ML Service

The basic ML logic lives in `backend/ml/`.

- `basicMatcher.js` scores sightings against lost reports using type, breed, colour, size, image signature, and distance.
- `delhi_pet_match_dataset_sample.csv` documents the Delhi-only model data shape.

The model is intentionally basic so the project remains MERN-only and easy to deploy on Render.

## API Endpoints

- `GET /api/health` checks the Node API.
- `GET /api/pets` lists reports.
- `POST /api/pets` creates a pet report.
- `GET /api/pets/:id` reads one pet report.
- `GET /api/sightings` lists sightings.
- `POST /api/sightings` creates a sighting.
- `GET /api/match/:lostReportId` ranks sightings for one lost report.
- `POST /api/auth/register` creates pet-parent, NGO, shelter, volunteer, or admin accounts.
- `POST /api/auth/login` signs in an account.
- `GET /api/community` lists community posts.
- `POST /api/community` creates community posts and local alerts.
- `GET /api/rescue` lists rescue cases.
- `POST /api/rescue` creates rescue workflow cases.
- `POST /api/adoption/applications` submits adoption applications.

## How The Work Fits Together

A user reports a lost pet from the React form. The frontend posts the report to Express, Express stores it in MongoDB, and Socket.io can notify connected clients. Sightings are saved separately with coordinates. The map displays both data types, and the match route sends a selected lost pet plus sightings to the Node basic matcher. The matcher returns ranked probabilities for likely matches.
