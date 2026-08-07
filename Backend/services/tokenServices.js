const jwt = require("jsonwebtoken");
require("dotenv").config();

const createtoken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "15m",
    },
  );
};
module.exports = createtoken