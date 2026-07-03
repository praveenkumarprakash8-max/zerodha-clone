import React from "react";

function LeftImage({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    // py-5 se sirf upar aur neeche padding milegi, left-right se nahi
    <div className="container py-5">
      {/* align-items-center se image aur text vertically ek line mein rahenge */}
      <div className="row align-items-center">
        {/* Left Column: Image */}
        <div className="col-md-6 text-center">
          {/* img-fluid class lagane se image kabhi grid se bahar nahi nikalegi */}
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "85%" }}
          />
        </div>

        {/* Right Column: Content */}
        <div className="col-md-6 mt-4 mt-md-0">
          <h3 className="fw-bold">{productName}</h3>
          <p className="text-muted my-3">{productDescription}</p>

          {/* Demo & Learn More Links */}
          <div className="mb-4">
            <a href={tryDemo} className="text-decoration-none me-4">
              Try Demo &rarr;
            </a>
            <a href={learnMore} className="text-decoration-none">
              Learn More &rarr;
            </a>
          </div>

          {/* App Badges */}
          <div className="d-flex gap-3">
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play"
                style={{ height: "40px" }}
              />
            </a>
            <a href={appStore}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="App Store"
                style={{ height: "40px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftImage;
