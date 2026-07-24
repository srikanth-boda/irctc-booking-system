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



const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

// app.get("/api/login",(req,res)=>{
//     const phoneNumber = req.body.phoneNumber;
// res.send("this is login",phoneNumber)
// })

app.get("/api/trains",(req,res)=>{
    const {from, to} = req.query;
    // console.log("reqquery", req.query)
    const trainsdata = [
  {
    id: 1,
    name: "Godavari Express",
    from: "HYD",
    to: "VSKP",
    date: "2024-01-25"
  },
  {
    id: 2,
    name: "Karnataka Express",
    from: "HYD",
    to: "BLR",
    date: "2024-01-25"
  },
  {
    id: 3,
    name: "Charminar Express",
    from: "HYD",
    to: "BLR",
    date: "2024-01-26"
  },
  {
    id: 4,
    name: "Seshadri Express",
    from: "HYD",
    to: "BLR",
    date: "2024-01-25"
  },
  {
    id: 5,
    name: "Coromandel Express",
    from: "HWH",
    to: "MAS",
    date: "2024-01-27"
  }
];

const filteredtrains = trainsdata.filter((trains)=>{
    return trains.from === from && trains.to === to
})
res.json({success: true, data:filteredtrains})
})

app.post("/api/bookings", (req,res)=>{

  const {tranNumber, name, date} = req.body
  console.log("reqbody", req.body)
  const pnr = "PNR1233";
  res.json({success: true, data:pnr})
})



app.post("/api/login",(req,res)=>{
  console.log("reqbody", req.body)
 const { username, password } = req.body
 if(username === "srikanth@" && password === "test@123"){
  res.json({message: true, username:username, password:password})
 }else{
  res.status(401).json("invalid credentials")
 }


})







app.listen(3200,()=>{
    console.log("server removed",3200)
});



















