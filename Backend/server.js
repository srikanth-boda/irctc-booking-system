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

require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");
const connectDB = require("./config/db")
const routes = require("./routes/userRouter")
const app = express();
app.use(cors());
app.use(express.json());
app.use("/user", routes)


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
app.get("/api/collections", async (req, res)=>{
  try {
    // client.connect();
    // db = client.db('IRCTC_APP');
  const data = await  db.listCollections().toArray()
  const collectionlist = data.map((ele)=>ele.name)
    console.log("collections list", collectionlist)
    res.status(200).json({message:true, data:collectionlist})
  } catch (error) {
    console.log("error",error)
  }
})

//Assignment--2--addBooking
app.post("/addBooking", async (req, res)=>{
try {
  const { PNR, passengerName, from,to, amount, status } = req.body;
   const bookingdata = await db.collection("transactionDetails").insertOne({ PNR, passengerName, from, to, amount, status });
   res.status(200).json({message:"booking successful"})
  
} catch (error) {
  console.log("error", error.message)
}

})

//Assignment--3--transactions--confirmed--expensive
app.get("/transactions", async (req, res)=>{
try {
  // const { PNR, passengerName, from,to, amount, status } = req.body;
   const bookingdata = await db.collection("transactionDetails").find({}).toArray()
   res.status(200).json({message:"booking successful array",bookingdata:bookingdata})
  
} catch (error) {
  console.log("error", error.message)
}

})

app.get("/transactions/confirmed", async (req, res)=>{
try {
  // const { PNR, passengerName, from,to, amount, status } = req.body;
   const bookingdata = await db.collection("transactionDetails").find({status: 'confirmed'}).toArray()
   
   res.status(200).json({message:"booking confirmed data",bookingdata:bookingdata})
  
} catch (error) {
  console.log("error", error.message)
}

})

app.get("/transactions/expensive", async (req, res)=>{
try {
  // const { PNR, passengerName, from,to, amount, status } = req.body;
   const bookingdata = await db.collection("transactionDetails").find({amount:{$lt: 1000 }}).toArray()

   res.status(200).json({message:"booking expensive data", bookingdata:bookingdata })
  
} catch (error) {
  console.log("error", error.message)
}

})

//Assignment-4--updateBooking/:PNR--cancelBooking/:PNR


app.put("/updateBooking/:PNR", async (req, res)=>{
try {
  // const { PNR, passengerName, from,to, amount, status } = req.body;
  const {PNR} = req.params
  const {status} = req.body
   const updatedata = await db.collection("transactionDetails").updateOne({PNR},{$set:{status}})

   res.status(200).json({message:"booking updated status data", updatedata:updatedata })
  
} catch (error) {
  console.log("error", error.message)
}

})

app.delete("/cancelBooking/:PNR", async (req, res)=>{
try {
  // const { PNR, passengerName, from,to, amount, status } = req.body;
  const {PNR} = req.params
  // const {status} = req.body
   const deletedata = await db.collection("transactionDetails").deleteOne({PNR})

   res.status(200).json({message:`booking deleted ${PNR} successfully`, deletedata:deletedata })
  
} catch (error) {
  console.log("error", error.message)
}

})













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
  });
});
