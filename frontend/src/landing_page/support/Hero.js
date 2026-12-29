import React from "react";

function Hero() {
  return (
    <section 
      className="container-fluid text-white py-5 mb-5" 
      style={{ backgroundColor: "#387ed1" }} // Matching the blue from your reference
    >
      <div className="container">
        
        {/* Top Header Row */}
        <div className="d-flex justify-content-between align-items-center mb-5 mt-2">
          <h4 className="fs-5 fw-normal mb-0">Support Portal</h4>
          <a href="/track-tickets" className="text-white text-decoration-underline">
            Track Tickets
          </a>
        </div>

        {/* Main Content Row */}
        <div className="row pb-4">
          
          {/* Left Column - Search and Quick Links */}
          <div className="col-lg-7 mb-4 mb-lg-0">
            <h1 className="fs-3 fw-normal mb-4" style={{ lineHeight: "1.4" }}>
              Search for an answer or browse help topics to create a ticket
            </h1>
            
            <div className="mb-4">
              <input 
                type="text" 
                className="form-control form-control-lg border-0 shadow-sm" 
                placeholder="Eg: how do i activate F&O, why is my order getting rejected.." 
                style={{ padding: "15px 20px", fontSize: "16px", borderRadius: "4px" }}
              />
            </div>

            <div className="d-flex flex-wrap gap-4 mt-4">
              <a href="#account" className="text-white text-decoration-underline" style={{ fontSize: "15px" }}>Track account opening</a>
              <a href="#segment" className="text-white text-decoration-underline" style={{ fontSize: "15px" }}>Track segment activation</a>
              <a href="#margins" className="text-white text-decoration-underline" style={{ fontSize: "15px" }}>Intraday margins</a>
              <a href="#manual" className="text-white text-decoration-underline" style={{ fontSize: "15px" }}>ApexTrade user manual</a>
            </div>
          </div>

          {/* Right Column - Featured Links */}
          <div className="col-lg-4 offset-lg-1 mt-4 mt-lg-0">
            <h2 className="fs-4 fw-normal mb-4">Featured</h2>
            <ol className="text-white ps-3" style={{ lineHeight: "2.2", fontSize: "15px" }}>
              <li className="mb-2">
                <a href="#featured-1" className="text-white text-decoration-underline">
                  Current Takeovers and Delisting - January 2026
                </a>
              </li>
              <li>
                <a href="#featured-2" className="text-white text-decoration-underline">
                  Latest Intraday leverages - MIS & CO
                </a>
              </li>
            </ol>
          </div>
          
        </div>
      </div>
    </section>
  );
}

export default Hero;    