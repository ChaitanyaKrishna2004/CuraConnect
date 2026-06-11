require('dotenv').config()
const express = require('express');
const app = express();
const { default: mongoose, connect } = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./src/config/db.js");


app.use(express.json());
app.use(cookieParser());    

connectDB()
    .then(() => {
        console.log("Database connection establishes...")
        app.listen(process.env.PORT, () =>{
            console.log("The server is listing on the port 7000");
        })
    })
    .catch((error) => {
            console.error("Database can not be connected!!", error);
        });