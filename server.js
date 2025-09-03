const express = require("express");
const axios = require("axios");
const app = express();
const PORT = 3000;

// Set EJS as template engine
app.set("view engine", "ejs");

// Serve static files
app.use(express.static("public"));

// Home route
app.get("/", (req, res) => {
    res.render("index", { data: null });
});

// Example API route
app.get("/data", async (req, res) => {
    try {
        // Example: Public API (Dog images)
        const response = await axios.get("https://dog.ceo/api/breeds/image/random");
        res.render("index", { data: response.data });
    } catch (error) {
        res.render("index", { data: { error: "Error fetching data" } });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
