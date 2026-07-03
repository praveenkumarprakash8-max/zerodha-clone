import React from "react";

function Pricing() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-4">
          <h2 className="mb-3 fs-2">Unbeatable pricing</h2>
          <p>
            We pioneered the concept of discount brokerage and price
            transparency in India.Flat fees and no hidden charges.
          </p>
          <a href="" className="" style={{ textDecoration: "none" }}>
            see pricing{" "}
            <i className="fas fa-long-arrow-alt-right ms-2 align-middle"></i>
          </a>
        </div>
        <div className="col-2"></div>
        <div className="col-6 mb-5">
          <div className="row text-center">
            <div className="col p-2 border">
              <h1 className="mb-3">₹0</h1>
              <p>
                Free equity delivery and<br></br> direct mutual funds
              </p>
            </div>
            <div className="col p-2 border">
              <h1 className="mb-3">₹20</h1>
              <p>Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
