import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore
}) {
  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center p-5 border-bottom">
        
        {/* Left Column: Text & Links */}
        <div className="col-md-6 p-3 pe-md-5">
          <h1 className="mb-4 fs-2 fw-bold text-dark">{productName}</h1>
          
          <p className="mb-4 fs-5 text-muted lh-lg">
            {productDescription}
          </p>
          
          {/* Action Links */}
          <div className="mb-4 mt-4">
            {tryDemo && (
              <a href={tryDemo} className="text-decoration-none fs-5 me-4 fw-medium">
                Try Demo &rarr;
              </a>
            )}
            {learnMore && (
              <a href={learnMore} className="text-decoration-none fs-5 fw-medium">
                Learn More &rarr;
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="col-md-6 p-3 text-center">
          <img 
            src={imageURL} 
            alt={productName} 
            className="img-fluid" 
          />
        </div>

      </div>
    </div>
  );
}

export default RightSection;