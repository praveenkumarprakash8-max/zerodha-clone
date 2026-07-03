import React from "react";

function RightImage({ imageURL, productName, productDescription, learnMore }) {
  return (
    // py-5 se top aur bottom padding milegi
    <div className="container py-5">
      {/* align-items-center se dono columns vertically ek line mein align honge */}
      <div className="row align-items-center">
        {/* 1st Column (Left Side): Content */}
        <div className="col-md-6">
          <h3 className="fw-semibold">{productName}</h3>{" "}
          {/* fw-semibold se heading halki patli dikhegi */}
          <p className="text-muted my-3">{productDescription}</p>
          {/* Learn More Link */}
          <div className="mb-4">
            <a href={learnMore} className="text-decoration-none">
              Learn More &rarr;
            </a>
          </div>
        </div>{" "}
        {/* <-- Content wala div yahan band hona zaroori tha */}
        {/* 2nd Column (Right Side): Image */}
        <div className="col-md-6 text-center mt-4 mt-md-0">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "85%" }} // Isse image ka size balance rahega
          />
        </div>
      </div>
    </div>
  );
}

export default RightImage;
