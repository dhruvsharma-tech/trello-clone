require("dotenv").config();
let express = require("express");
let app = express();
let cors = require("cors")

let connectDB = require("./config/db.js");
connectDB();

app.use(cors())
app.use(express.json())

app.get("/", (req,res)=>{
    res.send("hello world");
})

module.exports = app


