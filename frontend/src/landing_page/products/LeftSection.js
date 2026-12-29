import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore
}) {
  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center p-5 border-bottom">
        
        {/* Left Column: Image */}
        <div className="col-md-6 p-3 text-center">
          <img 
            src={imageURL} 
            alt={productName} 
            className="img-fluid" 
          />
        </div>

        {/* Right Column: Text & Links */}
        <div className="col-md-6 p-3 ps-md-5">
          {/* Added fw-bold to match RightSection */}
          <h1 className="mb-4 fs-2 fw-bold text-dark">{productName}</h1>
          
          {/* Added lh-lg to match RightSection */}
          <p className="mb-4 fs-5 text-muted lh-lg">{productDescription}</p>
          
          {/* Action Links (Now with conditional rendering like RightSection) */}
          <div className="mb-4 mt-4">
            {tryDemo && (
              <a href={tryDemo} className="text-decoration-none fs-5 me-5 fw-medium">
                Try Demo &rarr;
              </a>
            )}
            {learnMore && (
              <a href={learnMore} className="text-decoration-none fs-5 fw-medium">
                Learn More &rarr;
              </a>
            )}
          </div>
          
          {/* Store Badges (Now with conditional rendering) */}
          <div className="d-flex gap-3 mt-4 align-items-center">
            {googlePlay && (
              <a href={googlePlay} target="_blank" rel="noreferrer">
                <img 
                  src="media/images/googlePlayBadge.svg" 
                  alt="Google Play" 
                  style={{ height: '45px' }} 
                />
              </a>
            )}
            {appStore && (
              <a href={appStore} target="_blank" rel="noreferrer">
                <img 
                  src="media/images/appstoreBadge.svg" 
                  alt="App Store" 
                  style={{ height: '45px' }} 
                />
              </a>
            )}
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default LeftSection;