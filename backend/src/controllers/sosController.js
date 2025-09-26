// controllers/sosController.js

/**
 * Handles GET requests.
 * Simply sends the provided 'store' (now a live cache of Firebase data)
 * as a JSON response.
 */
exports.listSos = (store) => (req, res) => {
  res.json(store);
}

/**
 * Handles POST requests.
 * Validates the incoming data and writes it directly to the provided
 * Firebase database reference.
 */
exports.createSos = (dbRef) => async (req, res) => {
  try {
    const { name, contact, message, location } = req.body || {};

    // --- 1. Validation (unchanged) ---
    if (!name || !contact || !location || typeof location.lat !== 'number' || typeof location.lng !== 'number') {
      return res.status(400).json({ error: 'Invalid payload: name, contact, and location with lat/lng are required.' });
    }

    // --- 2. Create Alert Object (unchanged) ---
    // Note: Firebase will generate its own unique ID. We create our own for consistency.
    const alert = { 
      id: `sos_${Date.now()}`, 
      name, 
      contact, 
      message: message || '', 
      location, 
      type: 'API_SOS', // Differentiate from Flutter's MANUAL_SOS
      timestamp: new Date().toISOString()
    };

    // --- 3. Save to Firebase (CHANGED) ---
    // Instead of store.push(), we now use the database reference's push() method.
    // .push() generates a unique key for the new data entry.
    await dbRef.push(alert);

    // --- 4. Respond to Client (unchanged) ---
    res.status(201).json(alert);
    
  } catch (error) {
    console.error("Error creating SOS alert in Firebase:", error);
    res.status(500).json({ error: 'Failed to create SOS alert.' });
  }
}