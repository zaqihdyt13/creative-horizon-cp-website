import React from "react";

export const Hero = () => {
  return (
    <div
      className="jumbotron jumbotron-fluid bg-light pt-5 overflow-x-hidden w-100"
      style={{ height: "100vh" }}
    >
      <div className="container mt-5 pt-5 d-flex justify-content-around align-items-center position-relative">
        <div className="flex-sm-grow-0">
          <h1 className="display-4 mt-5">Fluid jumbotron</h1>
          <p className="lead w-75">
            This is a modified jumbotron that occupies the entire horizontal
            space of its parent.
          </p>
        </div>
        <div className="flex-sm-grow-1">
          <img
            src="/images/jumbo1.jpg"
            alt="jumbo 1"
            className="position-absolute z-1 top-0 rounded-circle object-fit-cover"
            style={{ width: "420px", height: "420px", right: "1rem" }}
          />
          <img
            src="/images/jumbo2.jpg"
            alt="jumbo 2"
            className="position-absolute z-3 rounded-circle object-fit-cover"
            style={{
              width: "250px",
              height: "250px",
              right: "18rem",
              top: "12rem",
            }}
          />
        </div>
      </div>
    </div>
  );
};
