const express = require('express');
const { postDecision } = require('../controllers/decisionController');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, postDecision);

module.exports = router;