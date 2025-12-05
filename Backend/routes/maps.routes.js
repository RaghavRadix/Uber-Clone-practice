const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const mapController = require('../controllers/map.controller')
const {query} = require('express-validator');

router.get('/get-coordinates', authMiddleware.authUser, query('address').notEmpty().withMessage('Address is required'), mapController.getCoordinates);

router.get('/get-distance-time', query('origin').notEmpty().withMessage('Origin is required'), query('destination').notEmpty().withMessage('Destination is required'), authMiddleware.authUser, mapController.getDistanceTime);

router.get('/get-suggestions', query('input').notEmpty().withMessage('Input is required'), authMiddleware.authUser, mapController.getAutoCompleteSuggestions);
module.exports = router;