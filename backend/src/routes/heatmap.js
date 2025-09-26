const express = require('express')
const { listPoints } = require('../controllers/heatmapController')

module.exports = function(pointsStore) {
  const router = express.Router()
  router.get('/', listPoints(pointsStore))
  return router
}


