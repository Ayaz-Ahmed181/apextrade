import React from 'react';

function Awards() {
  return ( 
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Left Image Column */}
        <div className="col-12 col-md-6 p-4">
          <img 
            src="media/images/largestBroker.svg" 
            alt="Largest stock broker in India" 
            className="img-fluid" 
          />
        </div>

        {/* Right Content Column */}
        <div className="col-12 col-md-6 p-4">
          <h1 className="fw-medium mb-3">Largest stock broker in India</h1>
          <p className="text-muted mb-4">
            2+ million ApexTrade clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:
          </p>

          {/* Highlights Grid */}
          <div className="row mb-4">
            <div className="col-6">
              <ul className="list-unstyled lh-lg">
                <li><i className="bi bi-dot"></i> Futures and Options</li>
                <li><i className="bi bi-dot"></i> Commodity derivatives</li>
                <li><i className="bi bi-dot"></i> Currency derivatives</li>
              </ul>
            </div>
            <div className="col-6">
              <ul className="list-unstyled lh-lg">
                <li><i className="bi bi-dot"></i> Stocks &amp; IPOs</li>
                <li><i className="bi bi-dot"></i> Direct mutual funds</li>
                <li><i className="bi bi-dot"></i> Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>

          {/* Press / Press Recognition */}
          <div className="text-center text-md-start">
            <img 
              src="media/images/pressLogos.png" 
              alt="Press logos" 
              className="img-fluid" 
              style={{ width: "90%" }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;