const express = require("express")
const router = express.Router();
const authmiddleware = require("../middleware/userMiddleware")
const {trainsdata,getTrainById} = require('../controllers/searchController');

const {register,login, profile} = require("../controllers/userController");
const booking = require("../controllers/bookingController")
router.post("/register",register);

router.post("/login",login);

router.get("/profile",authmiddleware,profile);
router.post("/trains", trainsdata);
router.get("/trains/:trainId", getTrainById);

router.post("/booking",authmiddleware,booking);

module.exports = router;
