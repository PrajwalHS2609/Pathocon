import React from "react";
import "./HomeServices.css";
import HomeServicesHead from "./HomeServicesHead";
import HomeServicesMain from './HomeServicesMain';
import { Link } from "react-router-dom";
const HomeServices = () => {
  return (
    <div className="homeService">
      <HomeServicesHead />
      <HomeServicesMain/>
      <div className="homeServiceContent">
        <h5><Link to={"/services"}>View All Services</Link></h5>
      </div>
    </div>
  );
};

export default HomeServices;
