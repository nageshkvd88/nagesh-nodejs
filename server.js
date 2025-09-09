const express = require("express");

const dotenv = require("dotenv");

const mongoose = require("mongoose")

const bodyparser = require("body-parser")

const employeRoutes= require("./routes/employeRoute")

const stRoutes= require("./routes/studentRoute")

const custRoutes = require("./routes/customerRoute")

const app = express();

const PORT = process.env.PORT || 5500;

dotenv.config();
app.use(bodyparser.json());

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Mongo DB Connected Success")
}).catch((error)=>{
    console.log(`${error}`) 
})

app.use('/employee', employeRoutes);
app.use('/student', stRoutes);
app.use('/customer', custRoutes);

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.listen(PORT, ()=>{
    console.log(`Server started and running Successfully with ${PORT}`);
})


