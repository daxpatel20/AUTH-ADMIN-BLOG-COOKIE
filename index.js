const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const path = require("path");
const connectDB = require("./config/db");

const app = express();
const PORT = 9094;

connectDB();

app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use("/public", express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

app.use("/", require("./routes/index"));

app.listen(PORT, () => {
    console.log(`Server Running http://localhost:${PORT}`);
});
