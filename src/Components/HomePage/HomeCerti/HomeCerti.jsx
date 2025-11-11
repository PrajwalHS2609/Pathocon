import React from "react";
import "./HomeCerti.css";
import certiLogo from "./../../../assets/NABL.png";

const HomeCerti = () => {
  return (
    <div className="homeCerti">
      <h2>Our Lab Certification</h2> <div className="homeCertiLine"></div>
      <div className="certi">
        <div className="certiImg">
          <img src={certiLogo} alt="certiLogo" />
        </div>
        <h3>
          National Accreditation Board for Testing and Calibration Laboratories
        </h3>
      </div>
    </div>
  );
};

export default HomeCerti;
