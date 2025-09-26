// routes/sos.js

const express = require('express');
const { listSos, createSos } = require('../controllers/sosController');

// The router now accepts an object with the live cache and the DB reference
module.exports = function({ liveAlertsCache, dbRef }) {
  const router = express.Router();

  // GET route uses the liveAlertsCache
  router.get('/', listSos(liveAlertsCache));

  // POST route uses the Firebase dbRef to create new alerts
  router.post('/', createSos(dbRef));
  
  return router;
}