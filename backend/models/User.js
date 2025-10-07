const mongoose = require('mongoose');
const { Schema } = mongoose;
const moment = require('moment-timezone');
const UserSchema = new Schema({
    Driver1: { type: String, required: true },
    Driver2: { type: String, required: true },
    MobileNumber1: { type: String, required: true, minlength: 10, maxlength: 10 },
    MobileNumber2: { type: String, required: true, minlength: 10, maxlength: 10 },
    VehicleNumber: { type: String, required: true },
    Starting: { type: String, required: true },
    Destination: { type: String, required: true },
    InitialKM: { type: Number, required: true },
    FinalKM: { type: Number, required: true },
    Total_distance: { type: Number, required: true },
    Purpose: { type: String, required: true },
    TravellerName: { type: String, required: true },
    TravellerContact: { type: String, required: true , minlength: 10, maxlength: 10},
    Date_Time: {
        type: String,
        default: () => moment().tz("Asia/Kolkata").format('DD/MM/YYYY HH:mm:ss')
    }
});

module.exports = mongoose.model('user', UserSchema);