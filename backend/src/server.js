const express = require('express');
const cors = require('cors');
require('dotenv').config();
const admin = require("firebase-admin");
const http = require('http');
const { Server } = require("socket.io");

// --- 1. FIREBASE & WEBSOCKET SETUP ---

// CORRECTED PATH: Use forward slashes for cross-platform compatibility.
const serviceAccount = require("C:/Users/paura/OneDrive/Desktop/sih/police_dashboard_sih-main/backend/project-1-acaa9-firebase-adminsdk-fbsvc-f3798356ba.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://project-1-acaa9-default-rtdb.asia-southeast1.firebasedatabase.app/"
});

const db = admin.database();
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for development
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// --- 2. LIVE DATA CACHE ---
const liveSosAlerts = []; 
const { touristLocations, permits } = require('./models');

// --- 3. REAL-TIME FIREBASE LISTENER ---
function setupFirebaseListeners() {
  const sosAlertsRef = db.ref("sos_alerts");
  const geofenceAlertsRef = db.ref("geofence_alerts");

  const listenForNewAlerts = (ref) => {
    ref.on('child_added', (snapshot) => {
      const newAlert = snapshot.val();
      console.log('New alert received from Firebase:', newAlert);
      
      liveSosAlerts.push({ id: snapshot.key, ...newAlert });
      io.emit('new-alert', newAlert);
    });
  };
  
  listenForNewAlerts(sosAlertsRef);
  listenForNewAlerts(geofenceAlertsRef);
}

// --- 4. ROUTES & WEBSOCKET CONNECTION ---

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'police-dashboard-backend' });
});

// --- MODIFIED ROUTER INITIALIZATION ---
// This now passes both the live cache (for listing alerts) and the
// Firebase DB reference (for creating new alerts via POST) to the router.
const sosRouter = require('./routes/sos')({
  liveAlertsCache: liveSosAlerts,
  dbRef: db.ref('sos_alerts') 
});
// ---

const heatmapRouter = require('./routes/heatmap')(touristLocations);
const permitsRouter = require('./routes/permits')(permits);

app.use('/api/sos', sosRouter);
app.use('/api/heatmap', heatmapRouter);
app.use('/api/permits', permitsRouter);

io.on('connection', (socket) => {
  console.log('Police dashboard client connected via WebSocket');
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});


// --- Tourist generator (This simulation logic remains unchanged) ---
const BOUNDS = { latMin: 18.45, latMax: 18.60, lngMin: 73.78, lngMax: 73.92 };
const MAX_TOURISTS = 5000;
const PRUNE_AGE_MS = 1000 * 60 * 10;
const TICK_MS = 2000;
const SPAWN_EVERY_MS = 2000;
const HOTSPOTS = [
  { lat: 18.5205, lng: 73.8567 },
  { lat: 18.5167, lng: 73.8563 },
  { lat: 18.5280, lng: 73.8740 },
];
const HOTSPOT_SPAWN_PROBABILITY = 0.85;
const HOTSPOT_RADIUS_LAT = 0.002;
const HOTSPOT_RADIUS_LNG = 0.002;

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function jitterValue(value, delta) { return value + (Math.random() * 2 - 1) * delta; }
// The content of these functions is omitted for brevity but is included in your file
function moveExistingTourists() {
    const movementDeltaLat = 0.0006
    const movementDeltaLng = 0.0006
    for (const t of touristLocations) {
        t.lat = clamp(jitterValue(t.lat, movementDeltaLat), BOUNDS.latMin, BOUNDS.latMax)
        t.lng = clamp(jitterValue(t.lng, movementDeltaLng), BOUNDS.lngMin, BOUNDS.lngMax)
        t.timestamp = Date.now()
    }
}
function pruneOldTourists() {
    const cutoff = Date.now() - PRUNE_AGE_MS
    for (let i = touristLocations.length - 1; i >= 0; i--) {
        if (touristLocations[i].timestamp < cutoff) {
            touristLocations.splice(i, 1)
        }
    }
}
let touristIdCounter = touristLocations.length;
function spawnNewTourists() {
    const spawnCount = 20 + Math.floor(Math.random() * 20) // 20-39
    for (let i = 0; i < spawnCount && touristLocations.length < MAX_TOURISTS; i++) {
        let lat, lng;
        if (Math.random() < HOTSPOT_SPAWN_PROBABILITY) {
            const center = HOTSPOTS[Math.floor(Math.random() * HOTSPOTS.length)]
            lat = clamp(jitterValue(center.lat, HOTSPOT_RADIUS_LAT), BOUNDS.latMin, BOUNDS.latMax)
            lng = clamp(jitterValue(center.lng, HOTSPOT_RADIUS_LNG), BOUNDS.lngMin, BOUNDS.lngMax)
        } else {
            lat = BOUNDS.latMin + Math.random() * (BOUNDS.latMax - BOUNDS.latMin)
            lng = BOUNDS.lngMin + Math.random() * (BOUNDS.lngMax - BOUNDS.lngMin)
        }
        touristLocations.push({ id: `t_${touristIdCounter++}`, lat, lng, timestamp: Date.now() })
    }
}
setInterval(() => { moveExistingTourists(); pruneOldTourists(); }, TICK_MS);
setInterval(() => { spawnNewTourists(); }, SPAWN_EVERY_MS);
// --- End of tourist generator ---


// --- 5. START SERVER AND FIREBASE LISTENER ---
server.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  // Start listening for Firebase alerts once the server is running
  setupFirebaseListeners();
});