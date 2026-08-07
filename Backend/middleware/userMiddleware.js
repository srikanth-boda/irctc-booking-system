const jwt = require("jsonwebtoken");

require("dotenv").config();

const authmiddleware = (req, res, next) => {

const token = req.headers.authorization?.split(" ")[1];
console.log("token",token)

if(!token){
    return res.status(401).json({message:"invalid token"})
}

try {
    const decode = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decode

    next();

} catch (error) {
    res.status(401).json({message:"invalid token"})
}


};

module.exports = authmiddleware