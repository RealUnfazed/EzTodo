const config = require("./config");
const express = require("express");
const session = require("express-session");
const mainRoutes = require("./routes/mainRoutes");
const authRoutes = require("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");
const mongoose = require("mongoose");

const app = express();
app.set("view engine", "ejs");

console.log("TODO APP INITIALIZING...");

app.listen(config.port, config.host, () => {
  console.log(`Server is running on ${config.host}:${config.port}`);
});

mongoose
  .connect("mongodb://127.0.0.1:27017/nodejs")
  .then(() => console.log("Connected To MongoDB!"))
  .catch((error) => console.log("Couldnt connect:", error));

app.use("/assets", express.static("assets"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: config.sessionSecret,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);

app.use("/", mainRoutes);
app.use("/api", todoRoutes);
app.use("/auth", authRoutes);
