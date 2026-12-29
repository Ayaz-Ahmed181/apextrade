import React from "react";
import { useResource } from "../api";

const Summary = ({ user }) => {
  const { data: allHoldings, loading, error } = useResource("/allHoldings");
  const { data: funds } = useResource("/funds");
  if (loading) return <p>Loading summary...</p>;
  if (error) return <p role="alert">Could not load summary.</p>;

  const invested = allHoldings.reduce((sum, item) => sum + item.avg * item.qty, 0);
  const current = allHoldings.reduce((sum, item) => sum + item.price * item.qty, 0);
  const pnl = current - invested;
  const pnlPct = invested > 0 ? (100 * pnl) / invested : 0;
  const balance = Number(funds?.balance ?? 0);
  const openingBalance = Number(funds?.openingBalance ?? 0);
  const usedMargin = Number(funds?.usedMargin ?? 0);

  return (
    <>
      <div className="username">
        <h6>Hi, {user?.username || "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{balance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{usedMargin.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>{" "}
            </p>
            <p>
              Opening balance <span>{openingBalance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({allHoldings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={pnl >= 0 ? "profit" : "loss"}>
              {pnl.toFixed(2)} <small>{pnlPct >= 0 ? "+" : ""}{pnlPct.toFixed(2)}%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{current.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>{invested.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
