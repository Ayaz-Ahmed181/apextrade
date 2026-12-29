import React from "react";

const ECOSYSTEM_APPS = [
  {
    name: "ApexTrade Console",
    description: "In-depth tradebooks, P&L heatmaps, and tax-ready reports.",
  },
  {
    name: "Apex Coin",
    description: "Direct mutual funds with zero commission.",
  },
  {
    name: "Apex Varsity",
    description: "Structured stock market lessons from basics to options.",
  },
  {
    name: "Kite Connect API",
    description: "HTTP/JSON APIs to automate orders and build trading tools.",
  },
];

const Apps = () => {
  return (
    <>
      <h3 className="title">Apps ({ECOSYSTEM_APPS.length})</h3>
      <div className="order-table">
        <table>
          <tbody>
            <tr>
              <th>App</th>
              <th>Description</th>
            </tr>
            {ECOSYSTEM_APPS.map((app) => (
              <tr key={app.name}>
                <td>{app.name}</td>
                <td className="align-left">{app.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Apps;
