const express = require('express');
const connectDB = require("./config/connectDB");
const dotenv = require('dotenv').config({path: "./config/.env"})
const app = express();
const port = process.env.PORT || 3000;
connectDB()
app.use(express.json());
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
})