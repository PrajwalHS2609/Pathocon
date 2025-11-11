import React from "react";
import xRay from "./../../assets/ServicesBanner/X Ray.png";

const XrayHeader = () => {
  return (
    <div className="pathologyHeader">
      <div className="pathologyHeaderCover" id="pathologyHeaderCover2">
        <h2>X-Ray in Rajajinagar, Bangalore</h2>
        <p>Creating Life's masterpiece, one kick at a time</p>
        <a href="tel:">
          <button>Call Us Now</button>
        </a>
      </div>
      <img src={xRay} alt="xRay" loading="lazy" />
    </div>
  );
};

export default XrayHeader;
