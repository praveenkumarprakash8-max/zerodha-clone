import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-4 " id="supportWrapper">
        <h1 className="fs-5">Support Portal</h1>
        <a href="">Track Tickets</a>
      </div>
      <div className="row p-3 ">
        <div className="col-6 p-3">
          <p className="fs-4">
            Search for an answer or browse help topics to create a ticket
          </p>
          <input
            placeholder="Eg: how do i activate F&O, why is my order getting rejected"
            className="mt-3 support-input "
          />
          <br /> <br />
          <a href="" className="me-3 small">
            Track account opening
          </a>
          <a href="" className="me-3 small">
            Track segment activation
          </a>
          <a href="" className="me-3 small">
            Intraday margins
          </a>
          <a href="" className="me-3 small">
            Kite user manual
          </a>
        </div>
        <div className="col-5 offset-1 p-3 ">
          <h1 className="fs-4">Featured</h1>
          <ol>
            <li>
              <a href="" className="small">
                Current Takeovers and Delisting - January 2024
              </a>
            </li>
            <br></br>
            <li>
              <a href="" className="small">
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
