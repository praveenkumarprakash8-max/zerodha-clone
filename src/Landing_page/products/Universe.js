import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1 className="mb-3">The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/smallcaseLogo.png"
            className="img-fluid w-50"
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-2">
            Thematic investment platform
          </p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/streakLogo.png"
            className="img-fluid w-50"
            alt="Streak"
          />
          <p className="text-small text-muted mt-2">Algo & strategy platform</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/sensibullLogo.svg"
            className="img-fluid w-50"
            alt="Sensibull"
          />
          <p className="text-small text-muted mt-2">Options trading platform</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/zerodhaFundhouse.png"
            className="img-fluid w-50"
            alt="Zerodha Fundhouse"
          />
          <p className="text-small text-muted mt-2">Asset management</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/goldenpiLogo.png"
            className="img-fluid w-50"
            alt="GoldenPi"
          />
          <p className="text-small text-muted mt-2">Bonds trading platform</p>
        </div>

        <div className="col-4 p-3 mt-5">
          <img
            src="media/images/dittoLogo.png"
            className="img-fluid w-50"
            alt="Ditto"
          />
          <p className="text-small text-muted mt-2">Insurance platform</p>
        </div>

        <button
          className="px-10px py-30px fs-5 mb-5 mt-3 btn btn-primary font-size-19.2px font-family-Inter"
          style={{ width: "203.49px", height: "44.38px", margin: "0 auto" }}
        >
          Signup now
        </button>
      </div>
    </div>
  );
}

export default Universe;
