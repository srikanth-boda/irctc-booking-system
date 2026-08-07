const mongoose = require("mongoose");

const userschema = new mongoose.Schema({

    email:{
        type:String,
        requied:true,
        unique:true
    },
    username:{
        type: String,
        requied:true
    },
    password:{
        type:String,
        required:true,
    },
    role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  }
})

module.exports = mongoose.model("User",userschema);