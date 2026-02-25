require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
            dbName: 'spa-crm' // Explicitly set database name
        });
        console.log("✅ MongoDB Connected Successfully");
    } catch (err) {
        console.error("❌ MongoDB Connection Error:", err.message);
        process.exit(1);
    }
};

connectDB();

mongoose.connection.on('error', err => {
    console.error('❌ Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('⚠️ Mongoose disconnected');
});

app.use("/api/appointments", require("./routes/appointments"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/enquiries", require("./routes/enquiries"));

app.listen(process.env.PORT, () =>
    console.log(`✅ Server running on port ${process.env.PORT}`)
);
