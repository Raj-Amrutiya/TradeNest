import React from "react";

function Pricing() {
  return (
    <div className="container p-4">
      <div className="row p-4 ps-lg-3 mt-lg-2 align-items-center">

        {/* Left Section */}
        <div className="col-12 col-lg-5">
          <h1 className="mb-4 fs-2">Unbeatable pricing</h1>

          <p className="lh-lg">
            We pioneered the concept of discount broking and price
            transparency in India. Flat fees and no hidden charges.
          </p>

          <div className="text-nowrap py-2">
            <a href="/pricing" className="text-decoration-none">
              See pricing
              <i className="fa-solid fa-arrow-right-long ms-2"></i>
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="col-12 col-lg-7 small">
          <div className="row align-items-center g-0 small">

            {/* Free Account Opening */}
            <div className="col-12 col-md-4 d-flex align-items-center">
              <img
                src="media/pricing-eq.svg"
                alt="Free Account Opening"
                className="img-fluid w-50"
              />

              <p className="text-muted small mb-0">
                Free account opening
              </p>
            </div>

            {/* Free Equity Delivery */}
            <div className="col-12 col-md-4 d-flex align-items-center">
              <img
                src="media/pricing-eq.svg"
                alt="Free Equity Delivery"
                className="img-fluid w-50"
              />

              <p className="text-muted small mb-0">
                Free equity delivery and direct mutual funds
              </p>
            </div>

            {/* Intraday and F&O */}
            <div className="col-12 col-md-4 d-flex align-items-center">
              <img
                src="media/other-trades.svg"
                alt="Intraday and F&O"
                className="img-fluid w-50"
              />

              <p className="text-muted small mb-0">
                Intraday and <br /> F&amp;O
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;