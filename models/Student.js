const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    id:{
        type:Number,
        required:true
    },
    studentname:{
        type:String,
        required:true
    },
    fname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:Number,
        required:true,
        unique:true
    },
    rollnumber:{
        type:String,
        required:true
    },
    dob:{
        type:String,
        required:true
    },
    branch:{
        type:String,
        required:true
    },
    semester:{
        type:Number,
        required:true
    }

})

module.exports = mongoose.model("Student", studentSchema);