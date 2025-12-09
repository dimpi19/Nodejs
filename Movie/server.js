const express = require("express");
const app = express();
const db = require("./config/db");
const U_router = require("./Router/MovieRouter");

app.use(express.json())
app.use("/movie", U_router);

app.listen(3002, () => {
    console.log("Server Listen");
})