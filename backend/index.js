const express = require("express");
require("dotenv").config();
const cors = require("cors");
const configureMongoDns = require("./dns-fix");

const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const User = require("./model/UserModel");
const authRoute = require("./Routes/AuthRoute");
const { verifyUser } = require("./Middlewares/AuthMiddleware");
const { getQuotes, getIndices } = require("./util/marketData");

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3002;
const murl = process.env.MONGO_URL;
// app.get('/addHoldings',async(req,res)=>
// {
//     let tempHoldings=[
//         {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
//     ]

//     tempHoldings.forEach((item)=>{
//         let newHolding=new HoldingsModel({
//             name:item.name,
//             qty:item.qty,
//             price:item.price,
//             avg:item.avg,
//             net:item.net,
//             day:item.day,
//         });

//         newHolding.save();
//     });

//     res.send("Done!");
// });
// app.get('/addPositions',async(req,res)=>
// {
//     let tempPositions=[
//         {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
//     ]

//     tempPositions.forEach((item)=>
//     {
//         let newPositions=new PositionsModel({
//             product:item.product,
//             name:item.name,
//             qty:item.qty,
//             avg:item.avg,
//             price:item.price,
//             net:item.net,
//             day:item.day,
//             isLoss:item.isLoss,
//         });

//         newPositions.save();
//     });

//     res.send("Done!");
// });
const allowedOrigins = (
  process.env.CLIENT_ORIGINS ||
  "http://localhost:3000,http://localhost:3001,http://localhost:3003,http://localhost:5173"
)
  .split(",")
  .map((url) => url.trim());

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

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/", authRoute);

app.get("/market/indices", verifyUser, async (req, res) => {
  try {
    const indices = await getIndices();
    res.json({ indices });
  } catch (error) {
    console.error("Error fetching indices:", error);
    res.status(500).json({ message: "Failed to fetch indices" });
  }
});

app.get("/market/quotes", verifyUser, async (req, res) => {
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

app.get("/funds", verifyUser, async (req, res) => {
  try {
    const [user, holdings] = await Promise.all([
      User.findById(req.user._id).select("balance openingBalance"),
      HoldingsModel.find({ owner: req.user._id }),
    ]);
    const balance = Number(user?.balance ?? 100000);
    const openingBalance = Number(user?.openingBalance ?? 100000);
    const usedMargin = holdings.reduce(
      (sum, item) => sum + Number(item.avg || 0) * Number(item.qty || 0),
      0
    );
    res.json({
      balance: Number(balance.toFixed(2)),
      openingBalance: Number(openingBalance.toFixed(2)),
      usedMargin: Number(usedMargin.toFixed(2)),
    });
  } catch (error) {
    console.error("Error fetching funds:", error);
    res.status(500).json({ message: "Failed to fetch funds" });
  }
});

app.post("/funds", verifyUser, async (req, res) => {
  try {
    const { action, amount } = req.body || {};
    const value = Number(amount);
    if (
      (action !== "ADD" && action !== "WITHDRAW") ||
      !Number.isFinite(value) ||
      value <= 0
    ) {
      return res.status(400).json({ message: "Enter a valid positive amount" });
    }

    const query =
      action === "WITHDRAW"
        ? { _id: req.user._id, balance: { $gte: value } }
        : { _id: req.user._id };
    const delta = action === "ADD" ? value : -value;

    const updatedUser = await User.findOneAndUpdate(
      query,
      { $inc: { balance: delta } },
      { new: true }
    ).select("balance openingBalance");

    if (!updatedUser) {
      return res.status(400).json({ message: "Insufficient funds to withdraw" });
    }

    const holdings = await HoldingsModel.find({ owner: req.user._id });
    const usedMargin = holdings.reduce(
      (sum, item) => sum + Number(item.avg || 0) * Number(item.qty || 0),
      0
    );

    res.json({
      balance: Number(updatedUser.balance.toFixed(2)),
      openingBalance: Number(updatedUser.openingBalance.toFixed(2)),
      usedMargin: Number(usedMargin.toFixed(2)),
    });
  } catch (error) {
    console.error("Error updating funds:", error);
    res.status(500).json({ message: "Failed to update funds" });
  }
});

app.get("/watchlist", verifyUser, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("watchlist");
    res.json(user?.watchlist || []);
  } catch (error) {
    console.error("Error fetching watchlist:", error);
    res.status(500).json({ message: "Failed to fetch watchlist" });
  }
});

app.post("/watchlist", verifyUser, async (req, res) => {
  try {
    const symbol =
      typeof req.body?.symbol === "string"
        ? req.body.symbol.trim().toUpperCase()
        : "";
    if (!symbol || symbol.length > 20) {
      return res.status(400).json({ message: "Enter a valid stock symbol" });
    }

    const user = await User.findById(req.user._id).select("watchlist");
    if (!user.watchlist.includes(symbol) && user.watchlist.length >= 50) {
      return res.status(400).json({ message: "Watchlist limit (50) reached" });
    }

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { watchlist: symbol } },
      { new: true }
    ).select("watchlist");

    res.status(201).json(updated.watchlist);
  } catch (error) {
    console.error("Error adding to watchlist:", error);
    res.status(500).json({ message: "Failed to add symbol" });
  }
});

app.delete("/watchlist/:symbol", verifyUser, async (req, res) => {
  try {
    const symbol = req.params.symbol.trim().toUpperCase();
    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { watchlist: symbol } },
      { new: true }
    ).select("watchlist");

    res.json(updated.watchlist);
  } catch (error) {
    console.error("Error removing from watchlist:", error);
    res.status(500).json({ message: "Failed to remove symbol" });
  }
});

app.get("/allHoldings", verifyUser, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({ owner: req.user._id });
    res.json(allHoldings);
  } catch (error) {
    console.error("Error fetching holdings:", error);
    res.status(500).json({ message: "Failed to fetch holdings" });
  }
});

app.get("/allPositions", verifyUser, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({ owner: req.user._id });
    res.json(allPositions);
  } catch (error) {
    console.error("Error fetching positions:", error);
    res.status(500).json({ message: "Failed to fetch positions" });
  }
});

app.get("/allOrders", verifyUser, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({ owner: req.user._id });
    res.json(allOrders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

app.post("/newOrder", verifyUser, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body || {};
    const trimmedName = typeof name === "string" ? name.trim() : "";

    if (
      !trimmedName ||
      !Number.isSafeInteger(qty) ||
      qty <= 0 ||
      !Number.isFinite(price) ||
      price <= 0 ||
      (mode !== "BUY" && mode !== "SELL")
    ) {
      return res.status(400).json({ message: "Invalid order details" });
    }

    const existing = await HoldingsModel.findOne({
      owner: req.user._id,
      name: trimmedName,
    });

    if (mode === "SELL" && (!existing || existing.qty < qty)) {
      return res.status(400).json({
        message: `Insufficient ${trimmedName} holdings to sell`,
      });
    }

    const orderValue = qty * price;
    let balanceAdjusted = false;

    if (mode === "BUY") {
      const debited = await User.findOneAndUpdate(
        { _id: req.user._id, balance: { $gte: orderValue } },
        { $inc: { balance: -orderValue } }
      );
      if (!debited) {
        return res.status(400).json({
          message: `Insufficient funds. Required ₹${orderValue.toFixed(2)}`,
        });
      }
      balanceAdjusted = true;
    }

    const newOrder = new OrdersModel({
      owner: req.user._id,
      name: trimmedName,
      qty,
      price,
      mode,
    });

    let savedOrder;
    try {
      savedOrder = await newOrder.save();

      if (mode === "BUY") {
        if (existing) {
          const totalQty = existing.qty + qty;
          existing.avg = (existing.avg * existing.qty + price * qty) / totalQty;
          existing.qty = totalQty;
          existing.price = price;
          await existing.save();
        } else {
          await HoldingsModel.create({
            owner: req.user._id,
            name: trimmedName,
            qty,
            avg: price,
            price,
            net: "+0.00%",
            day: "+0.00%",
            isLoss: false,
          });
        }
      } else {
        const remaining = existing.qty - qty;
        if (remaining === 0) {
          await HoldingsModel.deleteOne({ _id: existing._id });
        } else {
          existing.qty = remaining;
          existing.price = price;
          await existing.save();
        }
        await User.findByIdAndUpdate(req.user._id, {
          $inc: { balance: orderValue },
        });
      }
    } catch (holdingsError) {
      if (savedOrder) {
        await OrdersModel.deleteOne({ _id: savedOrder._id });
      }
      if (balanceAdjusted) {
        await User.findByIdAndUpdate(req.user._id, {
          $inc: { balance: orderValue },
        });
      }
      throw holdingsError;
    }

    res.status(201).send("Ordered");
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Check symbol, quantity, price and order side" });
    }
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Failed to place order" });
  }
});

if (!murl || !process.env.TOKEN_KEY) throw new Error("Set MONGO_URL and TOKEN_KEY");

configureMongoDns(murl).then(options => mongoose.connect(murl, options)).then(() => {
  app.listen(PORT, () => console.log("Server listening on port", PORT));
}).catch(error => {
  console.error("MongoDB connection failed", error.code || error.name);
  process.exitCode = 1;
});




