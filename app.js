const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.status(200).send("Hello Express!");
});

app.get("/api", (req, res) => {
    res.json({
        success: true,
        message: "API OK"
    });
});

module.exports = app;