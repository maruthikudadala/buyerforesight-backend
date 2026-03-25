const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());

// ✅ VERY IMPORTANT
app.use(express.json());

app.use("/users", userRoutes);

module.exports = app;