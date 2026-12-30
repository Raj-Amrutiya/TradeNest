import React from "react";

function Stats() {
  return (
    <div className="container p-5">
      <div className="row p-5">
        <div className="col-6 p-5">
          <h1 className="fs-2 mb-5">Trust With Confidence</h1>

          <h2 className="fs-4">Customer-first always</h2>
          <p className="text-muted">
            That's why 1.3+ crore customers trust Zerodha with ₹3.5+ <br></br>
            lakh crores worth of equity investments.{" "}
          </p>

          <h2 className="fs-4">No spam or gimmicks</h2>

          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push
            <br></br>notifications. High quality apps that you use at your pace,
            <br></br> the way you like.
          </p>

          <h2 className="fs-4">The Zerodha universe</h2>

          <p className="text-muted">
            Not just an app, but a whole ecosystem. Our investments in<br></br>{" "}
            30+ fintech startups offer you tailored services specific <br></br>
            to your needs.
          </p>

          <h2 className="fs-4">Do better with money</h2>

          <p className="text-muted">
            With initiatives like <a href=" " className="text-decoration-none">Nudge</a> and <a href=" " className="text-decoration-none">Kill Switch</a>, we don't just<br></br>{" "}
            facilitate transactions, but actively help you do better<br></br>
            with your money.
          </p>
        </div>

        <div className="col-6 p-5">
          <img
            src="media/ecosystem.png"
            alt="stats"
            className="mb-5"
            style={{ width: "90%" }}
          />

          <div className="d-flex justify-content-center gap-4 text-nowrap py-5">
            <a href=" " className="text-decoration-none">
              Explore our products
              <i className="fa-solid fa-arrow-right-long ms-2"></i>
            </a>

            <a href=" " className="text-decoration-none">
              Try Kite Demo 
              <i className="fa-solid fa-arrow-right-long ms-2"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;