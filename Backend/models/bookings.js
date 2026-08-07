const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    train:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Train"
    },

    passengers:[
        {

            name:String,

            age:Number,

            gender:String

        }
    ],

    totalPassengers:Number,

    totalAmount:Number

},{
    timestamps:true
});

module.exports =
mongoose.model("Booking",bookingSchema);