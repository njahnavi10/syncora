require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes =require("./routes/authRoutes");
const testRoutes =require("./routes/testRoutes");
const eventRoutes =require("./routes/eventRoutes");
const applicationRoutes =require("./routes/applicationRoutes");
const registrationRoutes =require("./routes/registrationRoutes");
const sponsorshipRoutes =require("./routes/sponsorshipRoutes");
const dashboardRoutes =require("./routes/dashboardRoutes");
const certificateRoutes =
require(
"./routes/certificateRoutes"
);
const taskRoutes =
require(
"./routes/taskRoutes"
);

const aiRoutes =
require(
"./routes/aiRoutes"
);

// dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/test",testRoutes);
app.use("/api/events",eventRoutes);
app.use("/api/applications",applicationRoutes);
app.use("/api/registrations",registrationRoutes);
app.use("/api/sponsorships",sponsorshipRoutes);
app.use(

"/api/dashboard",

dashboardRoutes

);
app.use(

"/api/certificates",

certificateRoutes

);
app.use(
"/api/tasks",
taskRoutes
);

app.use(
"/api/ai",
aiRoutes
);

app.get("/",(req,res)=>{
res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
console.log(`Server running on ${PORT}`);
});