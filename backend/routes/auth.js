const express = require('express');
const User = require('../models/User');
const router = express.Router();
const { body, validationResult } = require('express-validator');

router.post('/login', [
    body('Driver1', 'Driver 1 is required').isString().notEmpty(),
    body('Driver2', 'Driver 2 is required').isString().notEmpty(),
    body('MobileNumber1', 'Mobile Number 1 must be a 10 digit number').isString().isLength({ min: 10, max: 10 }),
    body('MobileNumber2', 'Mobile Number 2 must be a 10 digit number').isString().isLength({ min: 10, max: 10 }),
    body('VehicleNumber', 'Vehicle Number is required').isString().notEmpty(),
    body('Starting', 'Starting location is required').isString().notEmpty(),
    body('Destination', 'Destination is required').isString().notEmpty(),
    body('InitialKM', 'Initial KM must be a number').isNumeric(),
    body('FinalKM', 'Final KM must be a number').isNumeric(),
    body('Purpose', 'Purpose is required').isString().notEmpty(),
    body('TravellerName', 'Traveller Name is required').isString().notEmpty(),
    body('TravellerContact', 'Traveller Contact is required').isString().isLength({ min: 10, max: 10 }),
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const {
            Driver1, Driver2, MobileNumber1, MobileNumber2,
            VehicleNumber, Starting, Destination,
            InitialKM, FinalKM, Purpose, TravellerName, TravellerContact
        } = req.body;

        const Total_distance = FinalKM - InitialKM;

        const user = await User.create({
            Driver1,
            Driver2,
            MobileNumber1,
            MobileNumber2,
            VehicleNumber,
            Starting,
            Destination,
            InitialKM,
            FinalKM,
            Total_distance,
            Purpose,
            TravellerName,
            TravellerContact
        });

        res.json(user);
    }
    catch (error) {
        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
});

module.exports = router;