const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { searchByNama, searchByNim, searchByYmd } = require('../controllers/dataController');

router.use(authenticate);
router.get('/nama/:nama', searchByNama);
router.get('/nim/:nim', searchByNim);
router.get('/ymd/:ymd', searchByYmd);

module.exports = router;