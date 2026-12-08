const Train = require("../models/trainData");
const razorpay = require("../config/razorpay");

const createOrder = async(req,res)=>{

    const {trainId,passengers}=req.body;

    const train= await Train.findOne({trainId});

    const amount=train.price*passengers.length;

    const options={

        amount:amount*100,

        currency:"INR"

    };

    const order=await razorpay.orders.create(options);

    res.json(order);

}

module.exports = createOrder;