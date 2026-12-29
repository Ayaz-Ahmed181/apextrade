const express = require("express");
require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const configureMongoDns = require("./dns-fix");
const authRoute = require("./Routes/AuthRoute");
const marketRoute = require("./Routes/MarketRoute");
const tradingRoute = require("./Routes/TradingRoute");

const app = express();
app.set("trust proxy", 1); // Trust reverse-proxy headers (Render/Railway/Nginx) for HTTPS cookies.

const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL;

// =============================================================================
// Global Middleware (CORS, body parsing, cookies)
// =============================================================================

const allowedOrigins = (
  process.env.CLIENT_ORIGINS ||
  "http://localhost:3000,http://localhost:3001,http://localhost:3003,http://localhost:5173"
)
  .split(",")
  .map((url) => url.trim());

// Allow any localhost port only in development; production uses CLIENT_ORIGINS strictly.
const isLocalhostOrigin = (origin) =>
  process.env.NODE_ENV !== "production" &&
  /^http:\/\/localhost:\d+$/.test(origin);

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        isLocalhostOrigin(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// =============================================================================
// Routes
// =============================================================================

// Lightweight health check for deployment platforms.
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/", authRoute); // /signup, /login, /logout, /me
app.use("/market", marketRoute); // /market/indices, /market/quotes
app.use("/", tradingRoute); // /funds, /watchlist, /allHoldings, /allPositions, /allOrders, /newOrder

// =============================================================================
// Database Connection & Server Startup
// =============================================================================

if (!MONGO_URL || !process.env.TOKEN_KEY) {
  throw new Error("Set MONGO_URL and TOKEN_KEY");
}

configureMongoDns(MONGO_URL)
  .then((options) => mongoose.connect(MONGO_URL, options))
  .then(() => {
    app.listen(PORT, () => console.log("Server listening on port", PORT));
  })
  .catch((error) => {
    console.error("MongoDB connection failed", error.code || error.name);
    process.exitCode = 1;
  });
