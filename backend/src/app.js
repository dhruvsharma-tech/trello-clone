require("dotenv").config();
let express = require("express");
let app = express();
let cors = require("cors")

let connectDB = require("./config/db.js");
let boardRoutes = require("./routes/Board.route.js");

connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/boards", boardRoutes);

module.exports = app;


