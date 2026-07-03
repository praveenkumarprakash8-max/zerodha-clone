import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-4 fs-5">
          Free equity investments and flat ₹20 intraday and F&O trades
        </h3>
      </div>

      <div className="row p-5 mt-5  text-center justify-content-center">
        <div className="col-md-4 p-4">
          <img
            src="media/images/pricingEquity.svg"
            className="img-fluid w-75 mx-auto d-block mb-3"
            alt="Free equity delivery"
          />
          <h1 className="fs-4">Free equity delivery</h1>
          <p className="text-muted mt-3">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>

        <div className="col-md-4 p-4">
          <img
            src="media/images/intradayTrades.svg"
            className="img-fluid w-75 mx-auto d-block mb-3"
            alt="Intraday and F&O trades"
          />
          <h1 className="fs-4 text-nowrap">Intraday and F&O trades</h1>
          <p className="text-muted mt-3">
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades.
          </p>
        </div>

        <div className="col-md-4 p-4">
          <img
            src="media/images/pricingEquity.svg"
            className="img-fluid w-75 mx-auto d-block mb-3"
            alt="Free direct MFs"
          />
          <h1 className="fs-4">Free direct MF</h1>
          <p className="text-muted mt-3">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
