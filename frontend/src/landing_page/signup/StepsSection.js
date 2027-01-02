import React from "react";
import "../../index.css";

function StepsSection() {
  return (
    <div className="steps-section">
      <div className="steps-inner">
        <h3 className="steps-main-heading">
          Steps to open a demat account with Zerodha
        </h3>

        <div className="row mt-5 align-items-center justify-content-center steps-row">
          {/* Left Image */}
          <div className="col-md-6 d-flex justify-content-center">
            <img
              src="/media/steps-acop.svg"
              alt="Steps to open account"
              className="steps-image"
            />
          </div>

          {/* Right Numbered Steps */}
          <div className="col-md-5 steps-list">
            <div className="step-item">
              <span className="step-number">01</span>
              <span className="step-text">Enter the requested details</span>
            </div>

            <div className="step-item">
              <span className="step-number">02</span>
              <span className="step-text">Complete e-sign & verification</span>
            </div>

            <div className="step-item">
              <span className="step-number">03</span>
              <span className="step-text">Start investing!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StepsSection;