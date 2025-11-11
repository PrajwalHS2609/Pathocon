import React from "react";
import "./HomeHeader.css";
import HomeHeaderContent1 from "./HomeHeaderContent1";
import bannerVid from "../../../assets/Vid/PathaconVid.mp4";
const HomeHeader = () => {
  return (
    <div className="homeHeaderContainer">
      {/* <img
        src="https://img.freepik.com/free-photo/doctor-examining-mri-scan-results-patient-computer-monitor-hospital_637285-490.jpg?t=st=1729346596~exp=1729350196~hmac=3987265905253b8aeb79069f95f66c23066affb90ffedd0255ae4702daf0e611&w=2000"
        alt=""
      /> */}
      <video src={bannerVid} autoPlay muted loop></video>
      <div className="homeHeaderWrapper1">
        <HomeHeaderContent1 />
      </div>
    </div>
  );
};

export default HomeHeader;
