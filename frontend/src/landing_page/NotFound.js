import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container p-5 mb-5 text-center">
      <div className="row">
        <div className="col-12 col-md-8 offset-md-2 my-5">
          {/* Error Code Badge */}
          <span className="badge bg-light text-primary fs-6 px-3 py-2 border mb-3 rounded-pill">
            404 Error
          </span>

          <h1 className="fw-medium display-4 text-dark mb-3">
            Page Not Found
          </h1>

          <p className="text-muted fs-5 mb-4">
            We couldn’t find the page you were looking for. It might have been moved, deleted, or never existed.
          </p>

          <Link 
            to="/" 
            className="btn btn-primary fs-5 fw-medium px-4 py-2 rounded-2"
          >
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;