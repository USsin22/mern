const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/TP_1_v1_db")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// app.use("/equipes", require("./routes/equipeRoutes"));
app.use("/joueurs", require("./routes/joueurRoutes"));

app.listen(5000, () => {
    console.log("Server running -> 5000");
    

});

module.exports = app;