const express = require("express");
const shortid = require("shortid");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const urlDatabase = {};

app.post("/shorten", (req, res) => {

    const { longUrl } = req.body;

    const shortCode = shortid.generate();

    urlDatabase[shortCode] = longUrl;

    const shortUrl = `http://localhost:${PORT}/${shortCode}`;

    res.json({ shortUrl });

});

app.get("/:code", (req, res) => {

    const longUrl = urlDatabase[req.params.code];

    if (longUrl) {
        res.redirect(longUrl);
    } else {
        res.send("URL not found");
    }

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});