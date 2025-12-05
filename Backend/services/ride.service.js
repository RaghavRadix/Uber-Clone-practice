const rideModel = require('../models/ride.model');
const mapService = require('./maps.service');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

async function getFare(pickup, destination) {
    if(!pickup || !destination) {
        throw new Error('Pickup and destination are required');
    }
    const distanceTime = await mapService.getDistanceTime(pickup, destination);
    const baseFare = {
        auto: 10,
        moto: 50,
        car: 100,
    }

    const perKmRate = {
        auto: 5,
        moto: 10,
        car: 15,
    }

    const perMinRate = {
        auto: 1,
        moto: 2,
        car: 3,
    }

    const fare ={
        auto: baseFare.auto + ((distanceTime.distance.value / 1000) * perKmRate.auto) + ((distanceTime.duration.value / 60) * perMinRate.auto),
        moto: baseFare.moto + ((distanceTime.distance.value / 1000) * perKmRate.moto) + ((distanceTime.duration.value / 60) * perMinRate.moto),
        car: baseFare.car + ((distanceTime.distance.value / 1000) * perKmRate.car) + ((distanceTime.duration.value / 60) * perMinRate.car),
    }

    return fare;
}

function getOtp(num) {
    function generateOtp(num) {
       const otp = crypto.randomInt(Math.pow(10, num - 1), Math.pow(10, num)).toString();
       return otp;
    }
    return generateOtp(num);
}

module.exports.createRide = async ({
    user, pickup, destination, vehicleType
}) => {
    const fare = await getFare(pickup, destination);
    const ride = await rideModel.create({
        user,
        pickup,
        destination,
        otp: getOtp(6),
        fare: fare[vehicleType],
    })
    return ride;
}

