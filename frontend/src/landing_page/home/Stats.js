import React from 'react';

function Stats() {
  return ( 
    <div className="container p-5 mb-5">
      <div className="row align-items-center">
        {/* Left Column - Content & Trust Factors */}
        <div className="col-12 col-md-6 p-4">
          <h2 className="mb-5 fw-medium">Trust with confidence</h2>

          <h4 className="fs-5 fw-medium">Customer-first always</h4>
          <p className="text-muted mb-4">
            That's why 1.3+ crore customers trust ApexTrade with ₹3.5+ lakh crores worth of equity investments.
          </p>

          <h4 className="fs-5 fw-medium">No spam or nudges</h4>
          <p className="text-muted mb-4">
            No notifications, spam, "open-account" calls, or annoying pushes. High quality apps that you use at your pace, the way you like.
          </p>

          <h4 className="fs-5 fw-medium">The ApexTrade universe</h4>
          <p className="text-muted mb-4">
            Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
          </p>

          <h4 className="fs-5 fw-medium">Do better with money</h4>
          <p className="text-muted mb-4">
            With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
          </p>
        </div>

        {/* Right Column - Image & Action Links */}
        <div className="col-12 col-md-6 text-center p-4">
          <img 
            src="media/images/ecosystem.png" 
            alt="ApexTrade Ecosystem" 
            className="img-fluid mb-4"
            style={{ width: "90%" }} // Fixed the syntax error here
          />
          <div>
            <a href="#explore" className="mx-3 text-decoration-none fw-medium">
              Explore our products <i className="bi bi-arrow-right"></i>
            </a>
            <a href="#kite" className="mx-3 text-decoration-none fw-medium">
              Try Kite demo <i className="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;