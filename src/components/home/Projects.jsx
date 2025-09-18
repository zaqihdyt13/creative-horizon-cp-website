import React from "react";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import projectsState from "../../data/projectsState.json"

export const Projects = () => {
  return (
    <div className="container-fluid py-5">
      <div className="row justify-content-center align-items-center">
        <div className="col-sm-5">
          <h2 className="fs-4 ps-5 w-75">
            We have working foreign market 5 years successful developed 250
            projects
          </h2>
        </div>
        <div className="col-sm-4 mb-3 mb-sm-0">
          <div className="d-flex justify-content-center align-items-center">
            <div
              className="card mb-4 bg-dark bg-gradient text-light p-2"
              style={{ width: "19rem" }}
            >
              <div className="card-body">
                <RiVerifiedBadgeFill className="float-end" size={25} />
                <h5 className="card-title fw-bold">Best Achievement</h5>
                <p className="card-text">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
            </div>
          </div>
          <div
            className="card bg-dark bg-gradient text-light p-2"
            style={{ width: "19rem" }}
          >
            <div className="card-body">
              <RiVerifiedBadgeFill className="float-end" size={25} />
              <h5 className="card-title fw-bold">Smart Design Project</h5>
              <p className="card-text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="row bg-dark bg-gradient text-light pt-5 pb-4 mt-5">
          {projectsState.map((pState, index) => (
            <div className="col-sm-3 mb-3 mb-sm-0" key={index}>
              <div className="">
                <div className="text-center">
                  <h5 className="fs-6 text-white-50 fw-medium">{pState.title}</h5>
                  <p className="fs-4 fw-bold">{pState.state}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
