const router = require("express").Router();
const { verifyUser } = require("../Middlewares/AuthMiddleware");
const { getQuotes, getIndices } = require("../util/marketData");

// Returns cached live quotes for benchmark indices (NIFTY 50, SENSEX).
router.get("/indices", verifyUser, async (req, res) => {
  try {
    const indices = await getIndices();
    res.json({ indices });
  } catch (error) {
    console.error("Error fetching indices:", error);
    res.status(500).json({ message: "Failed to fetch indices" });
  }
});

// Returns cached live quotes for a comma-separated list of symbols (?symbols=INFY,TCS).
router.get("/quotes", verifyUser, async (req, res) => {
  try {
    const raw = typeof req.query.symbols === "string" ? req.query.symbols : "";
    const symbols = raw.split(",").filter(Boolean);
    if (!symbols.length) {
      return res.json({ quotes: {} });
    }
    const quotes = await getQuotes(symbols);
    res.json({ quotes });
  } catch (error) {
    console.error("Error fetching quotes:", error);
    res.status(500).json({ message: "Failed to fetch quotes" });
  }
});

module.exports = router;
