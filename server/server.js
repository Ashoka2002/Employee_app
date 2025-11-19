const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

// Database connect
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("hello");
});
app.use("/auth", require("./routes/authRoutes"));
app.use("/employee", require("./routes/employeeRoutes"));

app.listen(5000, () => console.log("Server running on port 5000, http://localhost:5000"));
