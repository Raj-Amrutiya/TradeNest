import React from "react";
import "../../index.css";
import InvestmentOptions from "./InvestmentOptions";
import Stepssection from "./StepsSection";

function Signup() {
  return (
    <>
      <div className="container mt-5 mb-5 signup-section">
        {/* Top Headings */}
        <h3 className="signup-main-heading">
          Open a free demat and trading account online
        </h3>
        <h5 className="signup-sub-heading">
          Start investing brokerage free and join a community of 1.8+ crore
          investors and traders
        </h5>

        {/* Main Two-Column Row */}
        <div className="row mt-5 align-items-center justify-content-center signup-row">
          {/* Left Side Image */}
          <div className="col-md-6 d-flex justify-content-center">
            <img
              src="/media/account_open.svg"
              alt="signup"
              className="signup-image"
            />
          </div>

          {/* Right Side Form */}
          <div className="col-md-5 d-flex flex-column justify-content-center align-items-start">
            <h2 className="signup-title">Signup now</h2>
            <p className="signup-subtitle">
              Or track your existing application
            </p>

            <form className="signup-form">
              {/* Mobile Input Group */}
              <div className="signup-phone-group">
                <span className="signup-country-code">
                  <img
                    src="https://flagcdn.com/w40/in.png"
                    alt="India"
                    className="signup-flag"
                  />
                  +91
                </span>
                <input
                  type="tel"
                  className="signup-phone-input"
                  id="number"
                  placeholder="Enter your mobile number"
                />
              </div>

              {/* Get OTP Button */}
              <button type="submit" className="signup-otp-btn">
                Get OTP
              </button>
            </form>

            {/* Terms */}
            <p className="signup-terms">
              By proceeding, you agree to the Zerodha{" "}
              <a href="#terms">terms</a> & <a href="#privacy">privacy policy</a>
            </p>

            <hr className="signup-divider" />

            {/* NRI Link */}
            <p className="signup-nri">
              Looking to open NRI account? <a href="#nri">Click here</a>
            </p>
          </div>
        </div>

        <InvestmentOptions />
      </div>

      {/* Full-width section outside the Bootstrap container */}
      <Stepssection />
    </>
  );
}

export default Signup;