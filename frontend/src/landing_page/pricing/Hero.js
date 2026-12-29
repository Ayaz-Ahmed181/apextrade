import React from "react";

function Hero() {
  return (
    <div className="container py-5">
      
      {/* Heading Section */}
      <div className="row mb-5 mt-5 text-center">
        <div className="col-12">
          <h1 className="fs-2 text-dark">Charges</h1>
          <p className="fs-5 text-secondary">List of all charges and taxes</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="row mt-5 pt-5 border-top text-center">
        
        {/* Left Column: Equity */}
        <div className="col-md-4 p-5">
          <img 
            src="media/images/pricingEquity.svg" 
            alt="Illustration for zero brokerage equity" 
            className="img-fluid mb-3" 
          />
          {/* Changed from <h1> to <h3> */}
          <h3 className="fs-4">Free equity delivery</h3>
          <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        {/* Middle Column: Intraday */}
        <div className="col-md-4 p-5">
          <img 
            src="media/images/intradayTrades.svg" 
            alt="Illustration for intraday trading" 
            className="img-fluid mb-3" 
          />
          <h3 className="fs-4">Intraday and F&O trades</h3>
          <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        {/* Right Column: Mutual Funds */}
        <div className="col-md-4 p-5">
          <img 
            src="media/images/pricingEquity.svg" 
            alt="Illustration for direct mutual funds" 
            className="img-fluid mb-3" 
          />
          <h3 className="fs-4">Free direct MF</h3>
          <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>

      </div>
    </div>
  );
}

export default Hero;