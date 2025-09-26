const express = require('express')
const { listPermits, createPermit } = require('../controllers/permitsController')

module.exports = function(permitsStore) {
  const router = express.Router()
  router.get('/', listPermits(permitsStore))
  router.post('/', createPermit(permitsStore))
  return router
}


