require("dotenv").config();
let express = require("express");
let app = express();
let cors = require("cors")

let connectDB = require("./config/db.js");
let boardRoutes = require("./routes/Board.route.js");
let listRoutes = require("./routes/List.routes.js");
let cardRoutes = require("./routes/card.routes.js");

connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/boards", boardRoutes);
app.use("/api/lists", listRoutes);
app.use("/api/cards", cardRoutes);


module.exports = app;


