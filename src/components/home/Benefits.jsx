import React from "react";
import { FaClockRotateLeft } from "react-icons/fa6";
import { BsFillLightningFill } from "react-icons/bs";
import { MdDiscount } from "react-icons/md";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import benefits from "../../data/benefits.json";

const iconMap = {
  FaClockRotateLeft,
  BsFillLightningFill,
  MdDiscount,
  VscWorkspaceTrusted,
};

export const Icon = ({ name, size, className }) => {
  const SetIcon = iconMap[name];

  return SetIcon ? <SetIcon name={name} size={size} className={className} /> : null;
};

export const Benefits = () => {
  return (
    <div className="container-md">
      <div className="row bg-dark bg-gradient text-light px-2 py-4 rounded-4">
        {benefits.map((benefit, index) => (
          <div className="col-sm-3 mb-3 mb-sm-0" key={index}>
            <div className="">
              <div className="text-center">
                <Icon name={benefit.icon} size={54} className="text-dark bg-light rounded-circle p-2 mb-3" />
                <h5 className="fs-5 fw-bold">{benefit.title}</h5>
                <p className="fs-6 text-white-50 fw-light">{benefit.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
