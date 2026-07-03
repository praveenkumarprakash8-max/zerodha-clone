import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#F5F5F5" }}>
      <div className="container border-top mt-5 ">
        <div className="row mt-5">
          <div className="col">
            <img
              src="media/images/logo.svg"
              alt="Zerodha Logo"
              style={{ width: "50%" }}
            ></img>
            <p className="mt-4 small">
              &copy; 2010-2024,Not Zerodha Broking Ltd. All rights reserved.
            </p>
            <div className="fs-4 mt-3">
              <p>
                <a
                  href="https://fontawesome.com/start"
                  className="text-decoration-none text-muted small me-3"
                >
                  <i class="fa fa-twitter"></i>
                </a>
                <a
                  href="https://www.facebook.com/zerodha"
                  className="text-decoration-none text-muted small me-3"
                >
                  <i class="fa fa-facebook"></i>
                </a>

                <a
                  href="https://www.facebook.com/zerodha"
                  className="text-decoration-none text-muted small  me-3"
                >
                  <i class="fa fa-instagram"></i>
                </a>

                <a
                  href="https://www.linkedin.com/feed/"
                  className="text-decoration-none text-muted small me-3"
                >
                  <i class="fa fa-linkedin"></i>
                </a>

                <a
                  href="https://www.facebook.com/zerodha"
                  className="text-decoration-none text-muted small me-3"
                >
                  <i class="fa fa-telegram"></i>
                </a>
              </p>
            </div>
          </div>

          <div className="col-md-3 d-flex flex-column gap-2 mb-4 mb-md-0">
            <p>Company</p>
            <a className="text-decoration-none text-muted small" href="">
              About
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Products
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Pricing
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Referral programme
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Careers
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Zerodha.tech
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Press & media
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Zerodha cares (CSR)
            </a>
          </div>

          <div className="col-md-3 d-flex flex-column gap-2 mb-4 mb-md-0">
            <p>Support</p>
            <a className="text-decoration-none text-muted small" href="">
              Contact
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Support portal
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Z-Connect blog
            </a>
            <a className="text-decoration-none text-muted small" href="">
              List of Charges
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Downloads & resources
            </a>
          </div>
          <div className="col-md-3 d-flex flex-column gap-2 mb-4 mb-md-0">
            <p>Account</p>
            <a className="text-decoration-none text-muted small" href="">
              Open an account
            </a>
            <a className="text-decoration-none text-muted small" href="">
              Fund transfer
            </a>
            <a className="text-decoration-none text-muted small" href="">
              60 day challenge
            </a>
          </div>
        </div>
        <div
          className="mt-5 text-small text-muted "
          style={{ fontSize: "14px" }}
        >
          <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
