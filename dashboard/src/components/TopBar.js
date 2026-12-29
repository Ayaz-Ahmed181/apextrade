import React, { useEffect, useState } from "react";
import { api } from "../api";
import Menu from "./Menu";

const FALLBACK_INDICES = [
  { symbol: "NIFTY 50", price: null, percent: "", isDown: false },
  { symbol: "SENSEX", price: null, percent: "", isDown: false },
];

/**
 * Renders live NIFTY 50 & SENSEX index quotes (polled every 45s) and the top Menu.
 */
const TopBar = ({ user }) => {
  const [indices, setIndices] = useState(FALLBACK_INDICES);

  useEffect(() => {
    let active = true;

    const loadIndices = () => {
      api
        .get("/market/indices")
        .then(({ data }) => {
          if (active && Array.isArray(data?.indices) && data.indices.length) {
            setIndices(data.indices);
          }
        })
        .catch(() => {});
    };

    loadIndices();
    const timer = setInterval(loadIndices, 45000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="topbar-container">
      <div className="indices-container">
        {indices.map((idx) => (
          <div
            className={idx.symbol === "SENSEX" ? "sensex" : "nifty"}
            key={idx.symbol}
          >
            <p className="index">{idx.symbol}</p>
            <p className={`index-points ${idx.isDown ? "down" : "up"}`}>
              {idx.price !== null ? idx.price.toFixed(2) : "--"}
            </p>
            <p className="percent">{idx.percent}</p>
          </div>
        ))}
      </div>

      <Menu user={user} />
    </div>
  );
};

export default TopBar;
