import React from "react";
import cardiology from "./../../assets/ServicesBanner/Cardiology.png";

const CardiologyHeader = () => {
  return (
    <div className="pathologyHeader">
      <div className="pathologyHeaderCover" id="pathologyHeaderCover2">
        <h2> Cardiology Test in Rajajinagar, Bangalore</h2>
        <p>Creating Life's masterpiece, one kick at a time</p>
        <a href="tel:9845605376">
          <button>Call Us Now</button>
        </a>
      </div>
      <img src={cardiology} alt="cardiology" loading="lazy" />
    </div>
  );
};

export default CardiologyHeader;
