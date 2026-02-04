const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const protect = require("./middleware/authMiddleware");


dotenv.config();
const app = express();

app.use(
  cors({
    origin: [
      "https://smart-job-portal-ten.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);



app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", protect, require("./routes/jobRoutes"));

app.use("/api/applications", protect, require("./routes/applicationRoutes"));
app.use("/uploads", express.static("uploads"));


app.get("/", (req, res) => {
  res.send("Job Portal Backend Running");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

