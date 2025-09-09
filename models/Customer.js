const express = require("express");
const { default: mongoose } = require("mongoose");

const customerSchema = new mongoose.Schema({
    applicantename:{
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
    dob:{
        type:String,
        required:true
        },
    gender:{
        type:String,
        required:true
    },
    fname:{
        type:String,
         required:true
    },
    mname:{
        type:String,
         required:true
    },
    address:{
        type:String,
        required:true,
    },
    accoutnumber : {
        type:Number,
        required:true
    },
    branchname:{
        type:String,
        required:true,
    },
    occupation:{
         type:String,
        required:true
    },
    nomineename:{
        type:String,
        required:true
    },
    pincode:{
        type:Number,
    },
    city:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    }

});

module.exports = mongoose.model('Customer', customerSchema)