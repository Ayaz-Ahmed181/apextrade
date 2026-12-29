import React from 'react';

function Education() {
  return ( 
    <div className="container p-5 mb-5">
      <div className="row align-items-center">
        {/* Left Column: Image placeholder & Education details */}
        <div className="col-12 col-md-6 text-center text-md-start mb-4 mb-md-0 p-4">
          <img 
            src="media/images/education.svg" 
            alt="Varsity Education" 
            className="img-fluid mb-4" 
            style={{ maxWidth: "80%" }}
          />
        </div>

        {/* Right Column: Text content & Links */}
        <div className="col-12 col-md-6 p-4">
          <h3 className="mb-3 fw-medium fs-2">Free and open market education</h3>
          
          <div className="mb-4">
            <h4 className="fs-5 fw-medium">Varsity</h4>
            <p className="text-muted">
              Varsity, the largest online bank of stock market education book in the world covering everything from the basics to advanced trading.
            </p>
            <a href="#varsity" className="text-decoration-none fw-medium">
              Varsity <i className="bi bi-arrow-right"></i>
            </a>
          </div>

          <div className="mt-4">
            <h4 className="fs-5 fw-medium">TradingQ&A</h4>
            <p className="text-muted">
              TradingQ&A, the most active trading and investment community in India for all your market related queries.
            </p>
            <a href="#tradingqna" className="text-decoration-none fw-medium">
              TradingQ&A <i className="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;