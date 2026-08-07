// const http = require("http");

// const PORT = 8080;
// const server = http.createServer((req, res) => {

//   if (req.url === "/shop/kids" && req.method === "GET") {
//     res.end("this is kids section");
//     return;
//   }
//   if(req.url === "/" && req.method === "GET"){
//     res.end("this is login")
//     return;
//   }
//   res.writeHead(404, {"content-type": "text/plain"})
//   res.end("404 response not found")
// });

// server.listen(PORT, () => {
//   console.log("server started", PORT);
// });
const Train = require("./models/trainData");
require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");
const connectDB = require("./config/db");
const routes = require("./routes/userRouter");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/user", routes);

// const mongodbUrl = "mongodbUrl"
// const client = new MongoClient(mongodbUrl);

app.get("/api/trains", (req, res) => {
  const { from, to } = req.query;
  // console.log("reqquery", req.query)
  const trainsdata = [
    {
      id: 1,
      name: "Godavari Express",
      from: "HYD",
      to: "VSKP",
      date: "2024-01-25",
    },
    {
      id: 2,
      name: "Karnataka Express",
      from: "HYD",
      to: "BLR",
      date: "2024-01-25",
    },
    {
      id: 3,
      name: "Charminar Express",
      from: "HYD",
      to: "BLR",
      date: "2024-01-26",
    },
    {
      id: 4,
      name: "Seshadri Express",
      from: "HYD",
      to: "BLR",
      date: "2024-01-25",
    },
    {
      id: 5,
      name: "Coromandel Express",
      from: "HWH",
      to: "MAS",
      date: "2024-01-27",
    },
  ];

  const filteredtrains = trainsdata.filter((trains) => {
    return trains.from === from && trains.to === to;
  });
  res.json({ success: true, data: filteredtrains });
});

app.post("/api/bookings", (req, res) => {
  const { tranNumber, name, date } = req.body;
  console.log("reqbody", req.body);
  const pnr = "PNR1233";
  res.json({ success: true, data: pnr });
});

app.post("/api/login", (req, res) => {
  console.log("reqbody", req.body);
  const { username, password } = req.body;
  if (username === "srikanth@" && password === "test@123") {
    res.json({ message: true, username: username, password: password });
  } else {
    res.status(401).json("invalid credentials");
  }
});

//Assignment--1--collections
app.get("/api/collections", async (req, res) => {
  try {
    // client.connect();
    // db = client.db('IRCTC_APP');
    const data = await db.listCollections().toArray();
    const collectionlist = data.map((ele) => ele.name);
    console.log("collections list", collectionlist);
    res.status(200).json({ message: true, data: collectionlist });
  } catch (error) {
    console.log("error", error);
  }
});

//Assignment--2--addBooking
app.post("/addBooking", async (req, res) => {
  try {
    const { PNR, passengerName, from, to, amount, status } = req.body;
    const bookingdata = await db
      .collection("transactionDetails")
      .insertOne({ PNR, passengerName, from, to, amount, status });
    res.status(200).json({ message: "booking successful" });
  } catch (error) {
    console.log("error", error.message);
  }
});

//Assignment--3--transactions--confirmed--expensive
app.get("/transactions", async (req, res) => {
  try {
    // const { PNR, passengerName, from,to, amount, status } = req.body;
    const bookingdata = await db
      .collection("transactionDetails")
      .find({})
      .toArray();
    res
      .status(200)
      .json({ message: "booking successful array", bookingdata: bookingdata });
  } catch (error) {
    console.log("error", error.message);
  }
});

app.get("/transactions/confirmed", async (req, res) => {
  try {
    // const { PNR, passengerName, from,to, amount, status } = req.body;
    const bookingdata = await db
      .collection("transactionDetails")
      .find({ status: "confirmed" })
      .toArray();

    res
      .status(200)
      .json({ message: "booking confirmed data", bookingdata: bookingdata });
  } catch (error) {
    console.log("error", error.message);
  }
});

app.get("/transactions/expensive", async (req, res) => {
  try {
    // const { PNR, passengerName, from,to, amount, status } = req.body;
    const bookingdata = await db
      .collection("transactionDetails")
      .find({ amount: { $lt: 1000 } })
      .toArray();

    res
      .status(200)
      .json({ message: "booking expensive data", bookingdata: bookingdata });
  } catch (error) {
    console.log("error", error.message);
  }
});

//Assignment-4--updateBooking/:PNR--cancelBooking/:PNR

app.put("/updateBooking/:PNR", async (req, res) => {
  try {
    // const { PNR, passengerName, from,to, amount, status } = req.body;
    const { PNR } = req.params;
    const { status } = req.body;
    const updatedata = await db
      .collection("transactionDetails")
      .updateOne({ PNR }, { $set: { status } });

    res
      .status(200)
      .json({ message: "booking updated status data", updatedata: updatedata });
  } catch (error) {
    console.log("error", error.message);
  }
});

app.delete("/cancelBooking/:PNR", async (req, res) => {
  try {
    // const { PNR, passengerName, from,to, amount, status } = req.body;
    const { PNR } = req.params;
    // const {status} = req.body
    const deletedata = await db
      .collection("transactionDetails")
      .deleteOne({ PNR });

    res
      .status(200)
      .json({
        message: `booking deleted ${PNR} successfully`,
        deletedata: deletedata,
      });
  } catch (error) {
    console.log("error", error.message);
  }
});

async function seeddata() {

   await Train.insertMany([
  {
    trainId: "T001",
    trainNumber: "12627",
    trainName: "Karnataka Express",
    from: "Bengaluru",
    to: "New Delhi",
    price: 1850,
    availableSeats: 120,
  },
  {
    trainId: "T002",
    trainNumber: "12626",
    trainName: "Kerala Express",
    from: "New Delhi",
    to: "Thiruvananthapuram",
    price: 2450,
    availableSeats: 95,
  },
  {
    trainId: "T003",
    trainNumber: "12723",
    trainName: "Telangana Express",
    from: "Hyderabad",
    to: "New Delhi",
    price: 1950,
    availableSeats: 80,
  },
  {
    trainId: "T004",
    trainNumber: "12724",
    trainName: "AP Express",
    from: "New Delhi",
    to: "Hyderabad",
    price: 1950,
    availableSeats: 110,
  },
  {
    trainId: "T005",
    trainNumber: "12841",
    trainName: "Coromandel Express",
    from: "Howrah",
    to: "Chennai",
    price: 1650,
    availableSeats: 140,
  },
  {
    trainId: "T006",
    trainNumber: "12622",
    trainName: "Tamil Nadu Express",
    from: "New Delhi",
    to: "Chennai",
    price: 2100,
    availableSeats: 75,
  },
  {
    trainId: "T007",
    trainNumber: "12002",
    trainName: "Bhopal Shatabdi",
    from: "New Delhi",
    to: "Bhopal",
    price: 1250,
    availableSeats: 60,
  },
  {
    trainId: "T008",
    trainNumber: "12009",
    trainName: "Ahmedabad Shatabdi",
    from: "Mumbai",
    to: "Ahmedabad",
    price: 950,
    availableSeats: 90,
  },
  {
    trainId: "T009",
    trainNumber: "12295",
    trainName: "Sanghamitra Express",
    from: "Bengaluru",
    to: "Patna",
    price: 2300,
    availableSeats: 85,
  },
  {
    trainId: "T010",
    trainNumber: "12615",
    trainName: "Grand Trunk Express",
    from: "Chennai",
    to: "New Delhi",
    price: 2200,
    availableSeats: 70,
  },
  {
    trainId: "T011",
    trainNumber: "12649",
    trainName: "Sampark Kranti",
    from: "Bengaluru",
    to: "Hazrat Nizamuddin",
    price: 2050,
    availableSeats: 130,
  },
  {
    trainId: "T012",
    trainNumber: "12839",
    trainName: "Chennai Mail",
    from: "Howrah",
    to: "Chennai",
    price: 1700,
    availableSeats: 100,
  },
  {
    trainId: "T013",
    trainNumber: "12951",
    trainName: "Mumbai Rajdhani",
    from: "Mumbai",
    to: "New Delhi",
    price: 2850,
    availableSeats: 55,
  },
  {
    trainId: "T014",
    trainNumber: "12301",
    trainName: "Howrah Rajdhani",
    from: "Howrah",
    to: "New Delhi",
    price: 2950,
    availableSeats: 45,
  },
  {
    trainId: "T015",
    trainNumber: "12213",
    trainName: "Duronto Express",
    from: "Mumbai",
    to: "New Delhi",
    price: 2600,
    availableSeats: 65,
  },
  {
    trainId: "T016",
    trainNumber: "11020",
    trainName: "Konark Express",
    from: "Bhubaneswar",
    to: "Mumbai",
    price: 1750,
    availableSeats: 105,
  },
  {
    trainId: "T017",
    trainNumber: "12760",
    trainName: "Charminar Express",
    from: "Hyderabad",
    to: "Chennai",
    price: 950,
    availableSeats: 115,
  },
  {
    trainId: "T018",
    trainNumber: "17230",
    trainName: "Sabari Express",
    from: "Hyderabad",
    to: "Thiruvananthapuram",
    price: 1800,
    availableSeats: 90,
  },
  {
    trainId: "T019",
    trainNumber: "16382",
    trainName: "Kanniyakumari Express",
    from: "Kanniyakumari",
    to: "Mumbai",
    price: 2350,
    availableSeats: 50,
  },
  {
    trainId: "T020",
    trainNumber: "12604",
    trainName: "Chennai Express",
    from: "Hyderabad",
    to: "Chennai",
    price: 850,
    availableSeats: 125,
  },
]);

  
  //  await Train.deleteMany({}); 
  
  
  
  console.log("deleted");
  console.log("trains data inserted");
}

//Database connection

// let db;

// async function connectiondb() {
//   try {
//     await client.connect(); //After connect(), client represents your connection to your MongoDB server
//     db = client.db("IRCTC_APP"); // From my MongoDB server, give me access to the database called IRCTC_APP
//     console.log("Database connected successfully");
//     // const details = await (await db.collection('TEST').find().toArray()).map((ele)=>ele.username)
//     // console.log("details", details)
//   } catch (error) {
//     console.log("error message", error.message);
//   }
// }


connectDB().then(() => {
  app.listen(3200, () => {
    console.log("server running", 3200);
//  seeddata();
   
  });
});
