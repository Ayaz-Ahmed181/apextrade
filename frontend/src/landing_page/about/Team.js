import React from "react";

function Team() {
  return (
    <div className="container py-5 mt-5">
      {/* Heading Section */}
      <div className="text-center mb-5 border-top pt-5">
        <h1 className="fs-2 text-dark fw-bold">People</h1>
      </div>

      {/* Content Section */}
      <div className="row align-items-center mt-4">
        
        {/* Left Column: Founder Image & Title */}
        <div className="col-md-5 text-center mb-4 mb-md-0">
          <img 
            src="media/images/spidy.jpg" 
            alt="Nithin Kamath" 
            className="img-fluid rounded-circle shadow-sm mb-3"
            style={{ width: '250px', height: '250px', objectFit: 'cover' }} 
          />
          <h3 className="fw-bold mb-1">Spidy</h3>
          <h6 className="text-primary fs-5">Founder & CEO</h6>
        </div>

        {/* Right Column: Biography & Text */}
        <div className="col-md-7 ps-md-4">
          <h3 className="mb-4 fw-semibold">The vision behind ApexTrade</h3>
          <p className="fs-5 text-muted mb-4">
            Spidy is the founder and CEO of <strong>ApexTrade</strong>, India's largest retail stockbroker. He is a visionary entrepreneur who has revolutionized the Indian stock trading industry by introducing innovative technology and radically transparent, low-cost brokerage services.
          </p>
          <p className="fs-5 text-muted">
            Bootstrapping the company from the ground up, his primary focus has always been on building powerful, in-house technology. Today, his mission continues to be making financial markets accessible, educational, and intuitive for millions of retail investors across the country.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Team;