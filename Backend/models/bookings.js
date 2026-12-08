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

     paymentId: {
        type:String,
        require: true
    },
     
    totalPassengers:Number,

    totalAmount:Number,
      
    bookingStatus: {
        type: String,
        require: true
    }

},{
    timestamps:true
});

module.exports =
mongoose.model("Booking",bookingSchema);