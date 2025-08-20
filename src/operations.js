import mongoose from "mongoose";
import {connectDB} from "./connectDB.js";

await connectDB();

const EmergencyVehicle = new mongoose.Schema({
    timestamp: {
        type: Date,
        required: true,
        default: Date.now()
    },
    vehicle_type: {
        type: String,
        enum: ["Ambulance", "Fire_Service", "Police_Service", "Others"],
        required: true
    },
    location: {
        type: {
            type:String,
            required: true,
            enum: ["Point"],
            default: "Point"
        },
        coordinates: {
            type: [Number],
            required: true,
        }
    }
}, {
    timestamps: true
});

const User = mongoose.model("User", EmergencyVehicle);

const user = new User({vehicle_type:"Ambulance", location:{coordinates:[77.5569, 15.3696]}});
await user.save().then(() => console.log("Data entered successfully!"));
