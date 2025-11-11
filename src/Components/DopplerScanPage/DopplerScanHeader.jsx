import React from "react";
import doppler from "./../../assets/ServicesBanner/Doppler.png";

const DopplerScanHeader = () => {
  return (
    <div className="pathologyHeader">
      <div className="pathologyHeaderCover" id="pathologyHeaderCover2">
        <h2>Doppler Scan in <br /> Rajajinagar, Bangalore </h2>
        <p>Creating Life's masterpiece, one kick at a time</p>
        <a href="tel:9845605376">
          <button>Call Us Now</button>
        </a>
      </div>
      <img src={doppler} alt="doppler" loading="lazy" />
    </div>
  );
};

export default DopplerScanHeader;
