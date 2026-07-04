const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const carController = require('../controllers/carController');

// Public routes
router.get('/', carController.getAllCars);
router.get('/featured', carController.getFeaturedCars);
router.get('/:id', carController.getCar);

// Protected routes
router.post('/', auth, carController.createCar);
router.put('/:id', auth, carController.updateCar);
router.delete('/:id', auth, carController.deleteCar);
router.get('/user/mycars', auth, carController.getMyCars);

module.exports = router;
