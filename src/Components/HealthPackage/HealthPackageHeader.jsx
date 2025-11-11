import React from "react";
import "./HealthPackage.css";
import packages from "./../../assets/package.jpg";

const HealthPackageHeader = () => {
  return (
    <div className="healthPackageHeader">
      <img src={packages} alt="package" />{" "}
    </div>
  );
};

export default HealthPackageHeader;
