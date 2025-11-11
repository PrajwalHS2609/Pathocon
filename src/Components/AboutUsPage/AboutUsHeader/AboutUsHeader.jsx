import React from "react";
import "./AboutUsHeader.css";
import abtImgBanner from "./../../../assets/aboutUsImg.png"
const AboutUsHeader = () => {
  return (
    <div className="aboutUsHeader">
      <img
        src={abtImgBanner}
        alt=""
      />
      <div className="aboutUsHeaderCover">
        <h1>About Us</h1>
      </div>
    </div>
  );
};

export default AboutUsHeader;
