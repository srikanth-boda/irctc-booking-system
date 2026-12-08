const Booking = require("../models/bookings");
const Train = require('../models/trainData')


const booking = async (req, res) => {
  try {
    const { trainId, passengers } = req.body;
console.log("req.body from booking",req.body)
    const seatCount = req.body.passengers.length;
    const train = await Train.findOne( {trainId});
    console.log("train for availability", train);

    if (train.availableSeats < seatCount) {
      return res.status(400).json({ message: "seats not available" });
    }
    train.availableSeats -= seatCount;
    await train.save();

    const totalAmount = seatCount * train.price;

    const newBooking = await Booking.create({
      user: req.user.id,
      train:  train._id,
      passengers: passengers,
      totalPassengers: seatCount,
      totalAmount: totalAmount,
    });
    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: newBooking,
    });
  } catch (error) {
    console.error(error);
    return res.status(400).json({
    success: false,
    message: error.message,
  });
  }
};

module.exports = {booking};
