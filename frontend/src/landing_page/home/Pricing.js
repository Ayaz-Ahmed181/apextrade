import React from 'react';

function Pricing() {
  return ( 
    <div className="container p-5 mb-5">
      <div className="row align-items-center">
        {/* Left Column: Heading & Description */}
        <div className="col-12 col-md-4 mb-4 mb-md-0">
          <h1 className="mb-3 fw-medium fs-2">Unbeatable pricing</h1>
          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.
          </p>
          <a href="#pricing" className="text-decoration-none fw-medium">
            See pricing <i className="bi bi-arrow-right"></i>
          </a>
        </div>

        {/* Spacer Column */}
        <div className="col-12 col-md-2"></div>

        {/* Right Column: Pricing Cards */}
        <div className="col-12 col-md-6">
          <div className="row text-center">
            {/* Free Delivery Card */}
            <div className="col-6 p-3 border rounded-start">
              <h1 className="mb-3 display-6 fw-bold">₹0</h1>
              <p className="text-muted small mb-0">
                Free equity delivery and direct mutual funds
              </p>
            </div>

            {/* Intraday & F&O Card */}
            <div className="col-6 p-3 border border-start-0 rounded-end">
              <h1 className="mb-3 display-6 fw-bold">₹20</h1>
              <p className="text-muted small mb-0">
                Intraday and F&O
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;