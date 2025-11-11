import React from "react";
import XrayHeader from "./XrayHeader";
import HomeCerti from "../HomePage/HomeCerti/HomeCerti";
import HomeWhy from "../HomePage/HomeWhy/HomeWhy";
import Reviews from "../HomePage/Reviews/Reviews";
import PathologyBook from "../PathologyPage/PathologyBook/PathologyBook";
import XrayHeaderContent from "./XrayContent/XrayHeaderContent";
import XrayFooterContent from "./XrayContent/XrayFooterContent";
import XrayPageService from "./XrayPageService";
import { Helmet } from "react-helmet-async";

const XrayPage = () => {
  return (
    <div className="homepage">
      <Helmet>
        <title>
          X-Ray in Rajajinagar, Bangalore - Leg, Hand, Dental, Chest & Abdominal
        </title>
        <meta
          name="description"
          content="X-Ray in Rajajinagar, Bangalore - Leg, Hand, Dental, Chest, Bone, Joint, General, RGU, MCU, HSG & Abdominal. Book an Appointment!"
        />
        <link
          rel="canonical"
          href="https://pathacondiagnostics.com/x-ray-in-rajajinagar-bangalore"
        />
      </Helmet>
      <XrayHeader />
      <XrayHeaderContent />
      <XrayPageService />
      <HomeCerti />
      <HomeWhy />
      <Reviews />
      <PathologyBook />
      <XrayFooterContent />
    </div>
  );
};

export default XrayPage;
