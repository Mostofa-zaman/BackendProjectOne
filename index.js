require("node:dns").setServers(["1.1.1.1", "8.8.8.8"]);
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const dbConnection = require("./config/dbConnection");
const authRoutes = require("./routes/authRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpecs = require("./config/swagger");

const app = express();

dbConnection();

console.log(process.env.MONGODB_USERNAME);

app.use(express.json());

app.use(
    "/tutututu",
     swaggerUi.serve,
     swaggerUi.setup(swaggerSpecs)
    );

app.use("/api/v1/auth", authRoutes);

app.listen(5000, () => {
  console.log("server is running");
});
