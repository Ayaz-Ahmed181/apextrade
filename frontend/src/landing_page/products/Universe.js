import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-5 pt-5 text-center">
      
      {/* Heading */}
      <h2 className="mb-4 fs-2 fw-bold text-dark">The ApexTrade Universe</h2>
      <p className="fs-5 text-muted mb-5">
        Extend your trading and investment experience even further with our partner platforms
      </p>

      {/* Grid of Partner Products */}
      <div className="row mt-5">
        
        {/* Partner 1 (e.g., Smallcase) */}
        <div className="col-md-4 p-4">
          <img 
            src="media/images/smallcaseLogo.png" 
            alt="Smallcase" 
            style={{ height: '40px' }} 
            className="mb-3"
          />
          <p className="text-muted fs-6">
            Thematic investing platform that helps you build a diversified long-term portfolio without any hassle.
          </p>
        </div>

        {/* Partner 2 (e.g., Streak) */}
        <div className="col-md-4 p-4">
          <img 
            src="media/images/streakLogo.png" 
            alt="Streak" 
            style={{ height: '40px' }} 
            className="mb-3"
          />
          <p className="text-muted fs-6">
            Systematic trading platform that allows you to create and backtest strategies without coding.
          </p>
        </div>

        {/* Partner 3 (e.g., Sensibull) */}
        <div className="col-md-4 p-4">
          <img 
            src="media/images/sensibullLogo.svg" 
            alt="Sensibull" 
            style={{ height: '40px' }} 
            className="mb-3"
          />
          <p className="text-muted fs-6">
            Options trading platform that lets you create, customize, and analyze options strategies easily.
          </p>
        </div>

        {/* Partner 4 (e.g., Ditto) */}
        <div className="col-md-4 p-4 mt-md-4">
          <img 
            src="media/images/dittoLogo.png" 
            alt="Ditto" 
            style={{ height: '40px' }} 
            className="mb-3"
          />
          <p className="text-muted fs-6">
            Personalized advice on life and health insurance. No spam and no mis-selling.
          </p>
        </div>

        {/* You can add more partners here as needed */}
		<div className="col-md-4 p-4 mt-md-4">
          <img 
            src="media/images/tijori.png" 
            alt="Tijori" 
            style={{ height: '40px' }} 
            className="mb-3"
          />
          <p className="text-muted fs-6">
					Investment research platform
			that offers detailed insights on stocks,
			sectors, supply chains, and more.
          </p>
        </div>

      </div>

      {/* Final Call to Action Button */}
      <div className="mt-5 mb-5 pb-5">
        <Link
          to="/signup"
          className="btn btn-primary fs-5 px-5 py-2 rounded-pill fw-medium shadow-sm"
        >
          Sign up now
        </Link>
      </div>

    </div>
  );
}

export default Universe;