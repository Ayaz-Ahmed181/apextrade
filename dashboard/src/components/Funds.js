import React, { useState } from "react";
import { api, useResource } from "../api";

const formatINR = (val) =>
  Number(val || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

/**
 * Per-user funds view displaying available cash, margin used, opening balance,
 * and working Add funds / Withdraw controls backed by /funds.
 */
const Funds = () => {
  const { data: funds, loading, error } = useResource("/funds");
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ text: "", isError: false });

  if (loading) return <p>Loading funds...</p>;
  if (error) return <p role="alert">Could not load funds.</p>;

  const balance = Number(funds?.balance ?? 0);
  const openingBalance = Number(funds?.openingBalance ?? 0);
  const usedMargin = Number(funds?.usedMargin ?? 0);

  const handleTransfer = async (action) => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setMessage({ text: "Enter a valid positive amount.", isError: true });
      return;
    }

    setBusy(true);
    setMessage({ text: "", isError: false });
    try {
      await api.post("/funds", { action, amount: numericAmount });
      setAmount("");
      window.dispatchEvent(new Event("orderSaved"));
      setMessage({
        text:
          action === "ADD"
            ? `Added ₹${formatINR(numericAmount)} successfully.`
            : `Withdrew ₹${formatINR(numericAmount)} successfully.`,
        isError: false,
      });
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Failed to update funds.",
        isError: true,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <input
          type="number"
          min="1"
          step="100"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            padding: "8px 10px",
            marginRight: "8px",
            width: "140px",
            border: "1px solid #ddd",
            borderRadius: "2px",
          }}
        />
        <button
          type="button"
          className="btn btn-green"
          disabled={busy}
          onClick={() => handleTransfer("ADD")}
          style={{ border: "none", cursor: "pointer" }}
        >
          Add funds
        </button>
        <button
          type="button"
          className="btn btn-blue"
          disabled={busy}
          onClick={() => handleTransfer("WITHDRAW")}
          style={{ border: "none", cursor: "pointer" }}
        >
          Withdraw
        </button>
      </div>

      {message.text && (
        <p
          role={message.isError ? "alert" : "status"}
          style={{
            color: message.isError ? "#df4949" : "#48c237",
            textAlign: "right",
            fontSize: "0.85rem",
            marginTop: "8px",
          }}
        >
          {message.text}
        </p>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{formatINR(balance)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{formatINR(usedMargin)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{formatINR(balance)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{formatINR(openingBalance)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
