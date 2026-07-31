const bcrypt = require("bcrypt");
const User = require("../models/User");

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
      return res.status(400).json({ message: "user is already existed" });
    }

    const passwordHashed = await bcrypt.hash(password, 12);

    const user = User.create({ email, password: passwordHashed });

    res.status(200).json({ message: "user created" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "invalid credentials" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "invalid credentials" });
    }
    res.json({ message: "login successful" });
  } catch (error) {
   res.status(500).json({message:error.message})

  }
};
