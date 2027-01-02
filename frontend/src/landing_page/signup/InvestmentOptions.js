import React from "react";
import "../../index.css";
import { Link } from "react-router-dom";

function InvestmentOptions() {
  return (
    <div className="container p-5 mb-5 investment-section">
      {/* Top: Already have a demat account? */}
      <div className="row text-center">
        <h4 className="mt-5 investment-top-heading">
          Already have a demat account?
        </h4>
        <p className="tag-line mt-2 text-decoration-none text-muted">
          Move your holdings to Zerodha and we'll cover your transfer costs, up
          to ₹500,{" "}
          <Link to="/products" className="text-decoration-none">
            learn more.
          </Link>
        </p>
      </div>

      {/* Main Investment Options Section */}
      <div className="investment-wrapper">
        <h3 className="investment-main-heading">
          Investment options with Zerodha demat account
        </h3>

        <div className="row investment-grid">
          {/* Stocks */}
          <div className="col-md-6 d-flex align-items-start investment-card">
            <img
              src="/media/stocks-acop.svg"
              alt="Stocks"
              className="investment-icon"
            />
            <div className="investment-text">
              <h4 className="investment-card-title">Stocks</h4>
              <p className="investment-card-desc">
                Invest in all exchange-listed securities
              </p>
            </div>
          </div>

          {/* Mutual funds */}
          <div className="col-md-6 d-flex align-items-start investment-card">
            <img
              src="/media/mf-acop.svg"
              alt="Mutual funds"
              className="investment-icon"
            />
            <div className="investment-text">
              <h4 className="investment-card-title">Mutual funds</h4>
              <p className="investment-card-desc">
                Invest in commission-free direct mutual funds
              </p>
            </div>
          </div>

          {/* IPO */}
          <div className="col-md-6 d-flex align-items-start investment-card">
            <img
              src="/media/ipo-acop.svg"
              alt="IPO"
              className="investment-icon"
            />
            <div className="investment-text">
              <h4 className="investment-card-title">IPO</h4>
              <p className="investment-card-desc">
                Apply to the latest IPOs instantly via UPI
              </p>
            </div>
          </div>

          {/* Futures & options */}
          <div className="col-md-6 d-flex align-items-start investment-card">
            <img
              src="/media/fo-acop.svg"
              alt="Futures & options"
              className="investment-icon"
            />
            <div className="investment-text">
              <h4 className="investment-card-title">Futures & options</h4>
              <p className="investment-card-desc">
                Hedge and mitigate market risk through simplified F&O trading
              </p>
            </div>
          </div>
        </div>

        {/* Explore Investments Button */}
        <div className="text-center">
          <button className="investment-explore-btn button-radius-10px">
            Explore Investments
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvestmentOptions;