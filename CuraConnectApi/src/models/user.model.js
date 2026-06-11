import mongoose from "mongoose";
const { Schema } = mongoose;

const User = new Schema({
    name: {
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true    
    },
    phone:{
        type:String ,
        required: true,
        unique: true
    },
    gender:{
        type:String
    },
    dateofBirth:{
        type: Date
    },
    address: {
        type:String
    },
    role:{
        type: CHAR,
        ENUM:[' P','D','A'],
        required: true
    },
    passwordHash: {
        type: String,
        default: ""
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    profile:{
        //Patient Only
        bloodType: String,
        emergencyContact:{
            contactName: String,
            contactPhone: String
        },
        healthStats: {
            height: String,
            weight: String,
            bmi: Number,
            lastCheckup: Date
        },
        //Doctor Only
         specialization: String,
         registrationNumber: String,
         registrationCouncil: String,
         registrationYear: String,
         education: {
            degree: String,
            college: String,
            yearOfCompletion: String,
            yearsOfExperience: Number
        },
        establishment: {
            name: String,
            city: String,
            locality: String
        },

        rating: { type: Number, default: 0 },
    }
},
{ timestamps: true })

module.exports = mongoose.model("User", userSchema);