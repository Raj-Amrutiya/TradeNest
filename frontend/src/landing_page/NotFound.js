import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5 fs-4 text-muted">404 Not Found</h1>
        <p className="text-muted mb-5">
       Oops! The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link className="nav-link px-0" to="/">
              <button className="btn btn-primary">Go Back Home</button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
