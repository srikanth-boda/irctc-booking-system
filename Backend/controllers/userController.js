const bcrypt = require("bcrypt");
const User = require("../models/User");
const createtoken = require("../services/tokenServices");


exports.register = async (req, res) => {
  try {
    const { email, password,username } = req.body;

    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
      return res.status(400).json({ message: "user is already existed" });
    }

    const passwordHashed = await bcrypt.hash(password, 12);

    const user = await User.create({ username, email, password: passwordHashed });

    res.status(200).json({ message: "user created" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



exports.login = async (req, res) => {
  try {
    const { username,password } = req.body;

     console.log("req.body", req.body)
    const user =  await User.findOne({ username });
    console.log("username", user.username)
     if (!user) {
      return res.status(401).json({success:flase, message: "invalid credentials" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ success:flase, message: "invalid password" });
    }

    const token = createtoken(user)
    res.status(200).json({ success:true, message: "login successful", data:username, token:token});
  } catch (error) {
   res.status(500).json({message:error.message})

  }
};




exports.profile = async (req,res) =>{
try {
  res.status(200).json({message:"the token is working"})
} catch (error) {
   res.status(401).json({message:"token is not working"})
}

}