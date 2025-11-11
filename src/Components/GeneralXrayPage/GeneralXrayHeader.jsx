import React from "react";
import generalXray from "./../../assets/ServicesBanner/General X Ray.png";

const GeneralXrayHeader = () => {
  return (
    <div className="pathologyHeader">
      <div className="pathologyHeaderCover" id="pathologyHeaderCover2">
        <h2>
          General X-Ray in <br />
          Rajajinagar, Bangalore
        </h2>
        <p>Creating Life's masterpiece, one kick at a time</p>
        <a href="tel:9845605376">
          <button>Call Us Now</button>
        </a>
      </div>
      <img src={generalXray} alt="generalXray" loading="lazy" />
    </div>
  );
};

export default GeneralXrayHeader;
