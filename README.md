# Police Dashboard - Full Stack (React + Express)

## Prerequisites
- Node.js 18+

## Project Structure
- `backend/` Express server with mock endpoints
- `frontend/` Vite React app with Tailwind, React Router, Leaflet

## Backend
1. Install
```
cd backend
npm install
```
2. Run (dev)
```
npm run dev
```
Server runs on `http://localhost:4000`.

### Endpoints
- `GET /api/sos` -> list SOS alerts
- `POST /api/sos` -> create alert `{ name, contact, message?, location:{lat,lng} }`
- `GET /api/heatmap` -> list tourist point samples
- `GET /api/permits` -> list permits
- `POST /api/permits` -> create permit `{ name, contact, area, validFrom, validTo, remarks? }`

## Frontend
1. Install
```
cd frontend
npm install
```
2. Run
```
npm run dev
```
App runs on `http://localhost:5173`.

## Notes
- Heatmap uses `leaflet.heat` with React-Leaflet.
- Update backend base URL if deploying (currently `http://localhost:4000`).
# police_dashboard_sih
