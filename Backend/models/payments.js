const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,

    orderId: String,

    paymentId: String,

    signature: String,

    amount: Number,

    status: {
        type: String,
        enum: ["Pending", "Success", "Failed"]
    }

}, { timestamps: true });

module.exports =
mongoose.model("Payment",paymentSchema);