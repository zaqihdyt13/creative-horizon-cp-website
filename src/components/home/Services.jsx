import React from "react";
import { IoIosArrowDroprightCircle } from "react-icons/io";

export const Services = () => {
  return (
    <div>
      <div className="container-md mt-5">
        <div className="d-flex justify-content-between align-items-center">
          <div className="">
            <h1 className="fs-2 fw-bold mb-3">Our Services</h1>
            <p className="w-75 text-secondary">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis
              vel quo laudantium autem, aspernatur rem!
            </p>
          </div>
          <button className="btn btn-dark">See All Services</button>
        </div>
        <div>
          <div className="d-flex align-items-center gap-4 mb-5">
            <div className="d-flex align-items-center gap-4">
              <img
                src="/images/services/service11.jpg"
                alt=""
                className="rounded object-fit-cover"
                style={{ width: "300px", height: "300px" }}
              />
              <img
                src="/images/services/service12.jpg"
                alt=""
                className="rounded object-fit-cover"
                style={{ width: "300px", height: "300px" }}
              />
            </div>
            <div>
              <h2 className="fs-3 fw-bold">
                Creative Company Branding Project
              </h2>
              <p className="text-secondary">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Cupiditate assumenda aperiam iusto, blanditiis natus vitae
                sapiente quis nobis nihil iste.
              </p>
              <a href="" className="text-decoration-none fw-bold">
                Discover now{" "}
                <IoIosArrowDroprightCircle size={22} className="mb-1" />
              </a>
            </div>
          </div>
          <div className="d-flex align-items-center gap-4 mb-5">
            <div>
              <h2 className="fs-3 fw-bold">
                Creative Company Branding Project
              </h2>
              <p className="text-secondary">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Cupiditate assumenda aperiam iusto, blanditiis natus vitae
                sapiente quis nobis nihil iste.
              </p>
              <a href="" className="text-decoration-none fw-bold">
                Discover now{" "}
                <IoIosArrowDroprightCircle size={22} className="mb-1" />
              </a>
            </div>
            <div className="d-flex align-items-center gap-4">
              <img
                src="/images/services/service11.jpg"
                alt=""
                className="rounded object-fit-cover"
                style={{ width: "300px", height: "300px" }}
              />
              <img
                src="/images/services/service12.jpg"
                alt=""
                className="rounded object-fit-cover"
                style={{ width: "300px", height: "300px" }}
              />
            </div>
          </div>
          <div className="d-flex align-items-center gap-4 mb-5">
            <div className="d-flex align-items-center gap-4">
              <img
                src="/images/services/service11.jpg"
                alt=""
                className="rounded object-fit-cover"
                style={{ width: "300px", height: "300px" }}
              />
              <img
                src="/images/services/service12.jpg"
                alt=""
                className="rounded object-fit-cover"
                style={{ width: "300px", height: "300px" }}
              />
            </div>
            <div>
              <h2 className="fs-3 fw-bold">
                Creative Company Branding Project
              </h2>
              <p className="text-secondary">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Cupiditate assumenda aperiam iusto, blanditiis natus vitae
                sapiente quis nobis nihil iste.
              </p>
              <a href="" className="text-decoration-none fw-bold">
                Discover now{" "}
                <IoIosArrowDroprightCircle size={22} className="mb-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
