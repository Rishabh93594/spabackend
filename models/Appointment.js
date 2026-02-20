const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
    name: String,
    service: String,
    date: String,
    time: String,
    phone: String,
    email: String,
    notes: String,
    amount: Number,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Appointment", AppointmentSchema);
