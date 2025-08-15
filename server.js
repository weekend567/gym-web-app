import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());

let quotes = [];
try {
  const quotesPath = path.join(process.cwd(), "fitness-quotes.json");
  const data = fs.readFileSync(quotesPath, "utf8");
  quotes = JSON.parse(data);
} catch (err) {
  console.error("Error reading quotes file:", err);
}

app.get("/api/fitness-quotes", (req, res) => {
  if (quotes.length === 0) {
    return res.status(404).json({ error: "No fitness quotes found" });
  }

  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];

  res.json(randomQuote);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});