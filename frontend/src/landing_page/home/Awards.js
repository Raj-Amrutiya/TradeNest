import React from "react";

function Awards() {
  return (
    <div className="container p-5 mb-5">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media/largestBroker.svg" alt="awards" className="mb-8" />
        </div>
        <div className="col-6 p-5">
          <h1>Largest Broker in India</h1>
          <p className="mb-5">
            We are the largest broker in India with over 10 million users and
            counting.
          </p>
          <div className="row">
            <div className="col-6 ">
              <ul>
                <li>
                  <p>Futures and Options</p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>

            <div className="col-6">
              <ul>
                <li>
                  <p>Stocks and IPOs</p>
                </li>
                <li>
                  <p>Direct mutual funds</p>
                </li>
                <li>
                  <p>Bonds and Government securities</p>
                </li>
              </ul>
            </div>
            <img src="media/press-logos.png" alt="awards" className="mt-3" style={{width:"95%"}} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;
