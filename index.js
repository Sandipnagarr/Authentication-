const express = require("express");
const app = express();

require("dotenv").config();
const PORT = process.env.PORT || 4000;

// middleware
app.use(express.json());

// database connection
require("./config/database").connect();

// routes
const userRoutes = require("./Routes/User");
app.use("/api/v1", userRoutes);

// test route (optional)
app.get("/", (req, res) => {
  res.json({ message: "API running" });
});

// server
app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});
