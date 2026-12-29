import React, { useState, useContext, useEffect } from "react";
import { api } from "../api";

import GeneralContext from "./GeneralContext";

import { Tooltip, Grow } from "@mui/material";

import {
  Add,
  BarChartOutlined,
  DeleteOutline,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist as defaultWatchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const DEFAULT_MAP = Object.fromEntries(
  defaultWatchlist.map((stock) => [stock.name.toUpperCase(), stock])
);

const WatchList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [symbols, setSymbols] = useState(defaultWatchlist.map((s) => s.name));
  const [liveQuotes, setLiveQuotes] = useState({});

  useEffect(() => {
    let active = true;
    api
      .get("/watchlist")
      .then(({ data }) => {
        if (active && Array.isArray(data)) setSymbols(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const symbolsKey = symbols.join(",");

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

  const handleAddSymbol = async (rawSymbol) => {
    const symbol = rawSymbol.trim().toUpperCase();
    if (!symbol) return;
    try {
      const { data } = await api.post("/watchlist", { symbol });
      if (Array.isArray(data)) setSymbols(data);
      setSearchQuery("");
    } catch {
      // Ignore invalid or duplicate symbol errors silently in UI.
    }
  };

  const handleRemoveSymbol = async (symbol) => {
    try {
      const { data } = await api.delete(`/watchlist/${encodeURIComponent(symbol)}`);
      if (Array.isArray(data)) setSymbols(data);
    } catch {
      // Ignore transient remove errors.
    }
  };

  const mergedWatchlist = symbols.map((name) => {
    const key = name.toUpperCase();
    const live = liveQuotes[key];
    const fallback = DEFAULT_MAP[key] || {
      name: key,
      price: 0,
      percent: "0.00%",
      isDown: false,
    };
    if (!live) return fallback;
    return {
      name: key,
      price: live.price,
      percent: live.percent,
      isDown: live.isDown,
    };
  });

  const normalizedQuery = searchQuery.trim().toUpperCase();
  const filteredWatchlist = mergedWatchlist.filter((stock) =>
    stock.name.includes(normalizedQuery)
  );
  const canAddQuery =
    normalizedQuery.length > 0 &&
    !symbols.some((s) => s.toUpperCase() === normalizedQuery);

  const data = {
    labels: mergedWatchlist.map((stock) => stock.name),
    datasets: [
      {
        label: "Price",
        data: mergedWatchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // export const data = {
  //   labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
  // datasets: [
  //   {
  //     label: "# of Votes",
  //     data: [12, 19, 3, 5, 2, 3],
  //     backgroundColor: [
  //       "rgba(255, 99, 132, 0.2)",
  //       "rgba(54, 162, 235, 0.2)",
  //       "rgba(255, 206, 86, 0.2)",
  //       "rgba(75, 192, 192, 0.2)",
  //       "rgba(153, 102, 255, 0.2)",
  //       "rgba(255, 159, 64, 0.2)",
  //     ],
  //     borderColor: [
  //       "rgba(255, 99, 132, 1)",
  //       "rgba(54, 162, 235, 1)",
  //       "rgba(255, 206, 86, 1)",
  //       "rgba(75, 192, 192, 1)",
  //       "rgba(153, 102, 255, 1)",
  //       "rgba(255, 159, 64, 1)",
  //     ],
  //     borderWidth: 1,
  //   },
  // ],
  // };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span className="counts"> {filteredWatchlist.length} / 50</span>
      </div>

      <ul className="list">
        {canAddQuery && (
          <li>
            <div className="item">
              <p>{normalizedQuery}</p>
              <button
                type="button"
                className="buy"
                onClick={() => handleAddSymbol(normalizedQuery)}
                style={{ display: "inline-flex", alignItems: "center", gap: "4px", borderRadius: "4px", padding: "4px 8px", cursor: "pointer" }}
              >
                <Add style={{ fontSize: "1rem" }} /> Add
              </button>
            </div>
          </li>
        )}
        {filteredWatchlist.map((stock) => {
          return (
            <WatchListItem
              stock={stock}
              key={stock.name}
              onRemove={handleRemoveSymbol}
            />
          );
        })}
      </ul>

      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, onRemove }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="item-info">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && (
        <WatchListActions
          uid={stock.name}
          price={stock.price}
          onRemove={onRemove}
        />
      )}
    </li>
  );
};

const WatchListActions = ({ uid, price, onRemove }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid, "BUY", price);
  };

  const handleSellClick = () => {
    generalContext.openBuyWindow(uid, "SELL", price);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleBuyClick}
        >
          <button className="buy">Buy</button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
          onClick={handleSellClick}
        >
          <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip
          title="Remove"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button
            type="button"
            className="action"
            onClick={() => onRemove(uid)}
          >
            <DeleteOutline className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};
