const crypto = require("crypto");
const Train = require('../models/trainData')
const Booking = require("../models/bookings");
const Payment = require("../models/payments");
 const verifyPayment = async (req, res) => {

    try {

        const {
            trainId,
            passengers,

            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body;


        const userId = req.user.id;


        // --------------------------------
        // 1. Create signature ourselves
        // --------------------------------

        const generatedSignature =
            crypto
                .createHmac(
                    "sha256",
                    process.env.RAZORPAY_KEY_SECRET
                )
                .update(
                    razorpay_order_id +
                    "|" +
                    razorpay_payment_id
                )
                .digest("hex");


        console.log(
            "Generated:",
            generatedSignature
        );

        console.log(
            "Received:",
            razorpay_signature
        );


        // --------------------------------
        // 2. Compare signatures
        // --------------------------------

        if (
            generatedSignature !==
            razorpay_signature
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Payment verification failed"

            });

        }


        console.log(
            "Payment verified successfully"
        );


        // --------------------------------
        // 3. Find train
        // --------------------------------

        const train =
            await Train.findOne({ trainId });


        if (!train) {

            return res.status(404).json({

                success: false,

                message: "Train not found"

            });

        }


        // --------------------------------
        // 4. Calculate amount again
        // --------------------------------

        const totalAmount =
            train.price * passengers.length;


        // --------------------------------
        // 5. Save Payment
        // --------------------------------

        const payment =
            await Payment.create({

                userId,

                trainId,

                orderId:
                    razorpay_order_id,

                paymentId:
                    razorpay_payment_id,

                signature:
                    razorpay_signature,

                amount:
                    totalAmount,

                status:
                    "Success"

            });


        // --------------------------------
        // 6. Reduce seats
        // --------------------------------

        train.availableSeats -=
            passengers.length;

        await train.save();


        // --------------------------------
        // 7. Create Booking
        // --------------------------------

        const booking =
            await Booking.create({

                userId,

                trainId,

                passengers,

                paymentId:
                    razorpay_payment_id,

                orderId:
                    razorpay_order_id,

                totalAmount,

                bookingStatus:
                    "Confirmed"

            });


        // --------------------------------
        // 8. Send response to React
        // --------------------------------

        return res.status(200).json({

            success: true,

            message:
                "Payment verified and booking confirmed",

            bookingId:
                booking._id,

            paymentId:
                payment.paymentId

        });


    } catch (error) {

        console.log(
            "Verify payment error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Payment verification failed"

        });

    }

};
module.exports = {verifyPayment};