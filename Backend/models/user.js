const mongoose = require("mongoose");

const userschema = new mongoose.Schema({

    email:{
        type:String,
        requied:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    }
})

module.exports = mongoose.model("User",userschema);