const router = require("express").Router();
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const User = require("../model/UserModel");
const { verifyUser } = require("../Middlewares/AuthMiddleware");

// Helper: computes total invested capital across a user's holdings.
async function getUsedMargin(userId) {
  const holdings = await HoldingsModel.find({ owner: userId });
  return holdings.reduce(
    (sum, item) => sum + Number(item.avg || 0) * Number(item.qty || 0),
    0
  );
}

// =============================================================================
// Funds (per-user cash balance & margin)
// =============================================================================

// Returns the authenticated user's available cash, opening balance, and used margin.
router.get("/funds", verifyUser, async (req, res) => {
  try {
    const [user, usedMargin] = await Promise.all([
      User.findById(req.user._id).select("balance openingBalance"),
      getUsedMargin(req.user._id),
    ]);
    res.json({
      balance: Number(Number(user?.balance ?? 100000).toFixed(2)),
      openingBalance: Number(Number(user?.openingBalance ?? 100000).toFixed(2)),
      usedMargin: Number(usedMargin.toFixed(2)),
    });
  } catch (error) {
    console.error("Error fetching funds:", error);
    res.status(500).json({ message: "Failed to fetch funds" });
  }
});

// Adds or withdraws funds atomically, preventing withdrawals beyond available balance.
router.post("/funds", verifyUser, async (req, res) => {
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

    const usedMargin = await getUsedMargin(req.user._id);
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

// =============================================================================
// Watchlist (per-user saved symbols, max 50)
// =============================================================================

router.get("/watchlist", verifyUser, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("watchlist");
    res.json(user?.watchlist || []);
  } catch (error) {
    console.error("Error fetching watchlist:", error);
    res.status(500).json({ message: "Failed to fetch watchlist" });
  }
});

router.post("/watchlist", verifyUser, async (req, res) => {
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

router.delete("/watchlist/:symbol", verifyUser, async (req, res) => {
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

// =============================================================================
// Portfolio & Orders (strictly scoped to req.user._id)
// =============================================================================

router.get("/allHoldings", verifyUser, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({ owner: req.user._id });
    res.json(allHoldings);
  } catch (error) {
    console.error("Error fetching holdings:", error);
    res.status(500).json({ message: "Failed to fetch holdings" });
  }
});

router.get("/allPositions", verifyUser, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({ owner: req.user._id });
    res.json(allPositions);
  } catch (error) {
    console.error("Error fetching positions:", error);
    res.status(500).json({ message: "Failed to fetch positions" });
  }
});

router.get("/allOrders", verifyUser, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({ owner: req.user._id });
    res.json(allOrders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// Places a BUY or SELL order with balance checks, holding updates, and rollback on failure.
router.post("/newOrder", verifyUser, async (req, res) => {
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

    // Atomically reserve funds before recording a BUY order.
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
      // Save the order first, then apply the matching holdings/balance update.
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
      // Roll back order record and reserved BUY funds if any step fails.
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

module.exports = router;
