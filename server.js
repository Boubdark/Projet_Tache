const express = require('express');
const connectDB = require("./config/connectDB");
const dotenv = require('dotenv').config({path: "./config/.env"})
const tacheRoute = require("./routes/tacheRoute");
const app = express();
const port = process.env.PORT || 3000;

connectDB();
app.use(express.json())
app.use("/api" , tacheRoute)
app.get("/", (req, res) => {
    res.send('Hello World!');
    console.log("process.env.NODE_ENV");
})
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
})