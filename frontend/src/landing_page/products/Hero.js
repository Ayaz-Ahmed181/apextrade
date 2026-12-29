import React from "react";

function Hero() {
  return (
    <div className="container text-center py-5 mt-5 border-bottom">
      {/* Main Heading */}
      <h1 className="display-4 fw-bold text-dark mb-3">
        ApexTrade Products
      </h1>
      
      {/* Subheading */}
      <h3 className="fs-4 text-muted mb-4">
        Sleek, modern, and intuitive trading platforms
      </h3>
      
      {/* Clickable Link */}
      <a 
        href="#offerings" 
        className="text-decoration-none fs-5 fw-semibold text-primary"
      >
        Check out our investment offerings &rarr;
      </a>
    </div>
  );
}

export default Hero;