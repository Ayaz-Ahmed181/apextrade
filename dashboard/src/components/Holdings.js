import React, { useEffect, useState } from "react";
import { api, useResource } from "../api";
import { VerticalGraph } from "./VerticalGraph";

/**
 * Displays per-user holdings with live LTP overlay, P&L totals, and price bar chart.
 */
const Holdings = () => {
  const { data: rawHoldings, loading, error } = useResource("/allHoldings");
  const [liveQuotes, setLiveQuotes] = useState({});
  const symbolsKey = rawHoldings.map((stock) => stock.name).join(",");

  useEffect(() => {
    if (!symbolsKey) return undefined;
    let active = true;

    const loadQuotes = () => {
      api
        .get(`/market/quotes?symbols=${encodeURIComponent(symbolsKey)}`)
        .then(({ data }) => {
          if (active && data?.quotes) setLiveQuotes(data.quotes);
        })
        .catch(() => {});
    };

    loadQuotes();
    const timer = setInterval(loadQuotes, 45000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [symbolsKey]);

  if (loading) return <p>Loading Holdings...</p>;
  if (error) return <p role="alert">Could not load Holdings.</p>;

  const allHoldings = rawHoldings.map((stock) => {
    const live = liveQuotes[stock.name.toUpperCase()];
    if (!live) return stock;
    const netPct = stock.avg > 0 ? ((live.price - stock.avg) / stock.avg) * 100 : 0;
    return {
      ...stock,
      price: live.price,
      day: live.percent,
      net: `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`,
    };
  });

  const labels = allHoldings.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  const invested = allHoldings.reduce((sum, item) => sum + item.avg * item.qty, 0);
  const current = allHoldings.reduce((sum, item) => sum + item.price * item.qty, 0);
  const pnl = current - invested;

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
          {allHoldings.map((stock) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = parseFloat(stock.day) < 0 ? "loss" : "profit";

            return (
              <tr key={stock._id || stock.name}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            {invested.toFixed(2)}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            {current.toFixed(2)}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={pnl >= 0 ? "profit" : "loss"}>
            {pnl.toFixed(2)} {invested > 0 && "(" + (100 * pnl / invested).toFixed(2) + "%)"}
          </h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
