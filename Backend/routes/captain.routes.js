const express = require('express');
const router = express.Router();
const {body} = require('express-validator');
const captainController = require('../controllers/captain.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/register', [
    body('fullname.firstname').notEmpty().withMessage('Firstname is required'),
    body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email'),
    body('password').isLength({min:6}).withMessage('Password is required').withMessage('Password must be at least 6 characters long'),
    body('vehicle.color').notEmpty().isLength({min:3}).withMessage('Color is required'),
    body('vehicle.plate').notEmpty().isLength({min:3}).withMessage('Plate is required'),
    body('vehicle.capacity').notEmpty().isInt({min:1}).withMessage('Capacity is required'),
    body('vehicle.vehicleType').notEmpty().isIn(['car', 'motorcycle', 'auto']).withMessage('Invalid vehicle type'),
], captainController.registerCaptain);

router.post('/login', [
    body('email').notEmpty().isEmail().withMessage('Invalid email'),
    body('password').notEmpty().isLength({min:6}).withMessage('Password is required').withMessage('Password must be at least 6 characters long'),
], captainController.loginCaptain);

router.get('/profile', authMiddleware.authCaptain, captainController.getCaptainProfile);

router.get('/logout', authMiddleware.authCaptain, captainController.logoutCaptain);

module.exports = router;