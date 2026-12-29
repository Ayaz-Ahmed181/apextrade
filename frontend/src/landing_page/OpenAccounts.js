import React from 'react';
import { Link } from 'react-router-dom';

function OpenAccounts() {
  return ( 
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <div className="col-12 col-md-8 offset-md-2">
          <h1 className="mt-5 fw-medium fs-2 text-dark">
            Open an ApexTrade account
          </h1>
          
          <p className="text-muted mt-3 fs-5">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&amp;O trades.
          </p>

          <Link 
            to="/signup"
            className="btn btn-primary fs-5 fw-medium px-4 py-2 mt-4 rounded-2"
            style={{ minWidth: "200px" }}
          >
            Sign up now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OpenAccounts;