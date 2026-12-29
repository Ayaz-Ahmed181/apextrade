import React, { useState, useContext, useEffect } from "react";
import { api } from "../api";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

/**
 * Order entry modal shared by both BUY and SELL actions from the watchlist.
 * Submits to POST /newOrder and dispatches "orderSaved" to refresh dashboard views.
 */
const BuyActionWindow = ({ uid, mode = "BUY", initialPrice = 0 }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice);
  const { closeBuyWindow } = useContext(GeneralContext);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setStockQuantity(1);
    setStockPrice(initialPrice);
    setError("");
  }, [uid, mode, initialPrice]);
  const qty = Number(stockQuantity);
  const price = Number(stockPrice);
  const valid = Number.isSafeInteger(qty) && qty > 0 && Number.isFinite(price) && price > 0;
  const isSell = mode === "SELL";

  const handleOrderClick = async () => {
    if (!valid || busy) return;
    setBusy(true);
    setError("");
    try {
      await api.post("/newOrder", { name: uid, qty, price, mode });
      window.dispatchEvent(new Event("orderSaved"));
      closeBuyWindow();
    } catch (err) {
      setError(err.response?.data?.message || "Order unconfirmed. Check Orders before retrying.");
      setBusy(false);
    }
  };

  const handleCancelClick = () => {
      closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div
        className="header"
        style={{ background: isSell ? "#ff5722" : "#4184f3" }}
      >
        <h3>
          {isSell ? "Sell" : "Buy"} {uid} <span>NSE</span>
        </h3>
      </div>
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      {error && <p role="alert">{error}</p>}
      <div className="buttons">
        <span>Order value ₹{(qty * price).toFixed(2)}</span>
        <div>
          <button
            disabled={!valid || busy}
            className={isSell ? "btn btn-orange" : "btn btn-blue"}
            onClick={handleOrderClick}
          >
            {isSell ? "Sell" : "Buy"}
          </button>
          <button disabled={busy} className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
