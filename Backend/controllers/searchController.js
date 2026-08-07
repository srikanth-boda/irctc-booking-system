const Train = require("../models/trainData");

const trainsdata = async (req, res) => {
  try {
    const { From, To } = req.body;
    console.log("req.body data", req.body);
    const train = await Train.find({});
    // console.log("trins", train);
    const filteredData = train.filter((ele) => {
      console.log("Comparing:", ele.from, ele.to, "with", From, To);
      return ele.from.trim() === From.trim() && ele.to.trim() === To.trim();
      //  console.log("ele", ele)
    });

    // console.log("filteredData",filteredData)
    res
      .status(200)
      .json({ message: "list fo trains found", data: filteredData });
  } catch (error) {
    res.status(400).json({ message: "result not found" });
  }
};

const getTrainById = async (req, res) => {
  try {
    // req.params.id extracts the ID from the URL path
    const { trainId } = req.params;
    // console.log("req.params",req.params)
    const train = await Train.findOne({ trainId });
    //  console.log("train", train)

    // If no train matches that ID, return a 404 error
    if (!train) {
      return res.status(404).json({ message: "Train not found" });
    }

    res.status(200).json({ message: "train details found", data: train });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { trainsdata, getTrainById };
