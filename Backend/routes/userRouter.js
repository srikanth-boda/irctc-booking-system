const express = require("express")
const router = express.Router();
const authmiddleware = require("../middleware/userMiddleware")


const {register,login, profile} = require("../controllers/userController");

router.post("/register",register);

router.post("/login",login);

router.get("/profile",authmiddleware,profile);


module.exports = router;
