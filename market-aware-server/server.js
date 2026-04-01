const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());

const PORT = 5000;

// Route to fetch sentiment
app.get("/api/sentiment", async (req, res) => {
  try {
    // Example: Fetch news (you can replace with real API)
    const newsText = "Semiconductor supply disrupted due to war";

    // Dummy sentiment logic (you can replace with real API later)
    let sentiment = "Positive";

    if (newsText.toLowerCase().includes("war") || newsText.toLowerCase().includes("disrupted")) {
      sentiment = "Negative";
    }

    res.json({
      topic: "Semiconductor Supply",
      sentiment: sentiment,
      message:
        sentiment === "Negative"
          ? "Buy Now before prices increase!"
          : "Stable market conditions",
    });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});