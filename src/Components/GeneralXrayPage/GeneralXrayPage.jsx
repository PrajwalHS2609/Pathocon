import React from "react";
import HomeCerti from "../HomePage/HomeCerti/HomeCerti";
import HomeWhy from "../HomePage/HomeWhy/HomeWhy";
import Reviews from "../HomePage/Reviews/Reviews";
import PathologyBook from "../PathologyPage/PathologyBook/PathologyBook";
import GeneralXrayHeaderContent from "./GeneralXrayContent/GeneralXrayHeaderContent";
import GeneralXrayHeader from "./GeneralXrayHeader";
import GeneralXrayFooterContent from "./GeneralXrayContent/GeneralXrayFooterContent";
import GeneralXrayService from "./GeneralXrayService";
import { Helmet } from "react-helmet-async";

const GeneralXrayPage = () => {
  return (
    <div className="homepage">
      <Helmet>
        <title>
          General X-Ray in Rajajinagar, Bangalore | Best General X-Ray in
          Bangalore
        </title>
        <meta
          name="description"
          content="General X-Ray in Rajajinagar, Bangalore. At Pathacon Diagnostics, we are proud to offer high-quality X-ray services that provide physicians with the detailed information needed to make informed medical decisions."
        />
        <link
          rel="canonical"
          href="https://pathacondiagnostics.com/general-x-ray-in-rajajinagar-bangalore"
        />
      </Helmet>
      <GeneralXrayHeader />
      <GeneralXrayHeaderContent />
      <GeneralXrayService />
      <HomeCerti />
      <HomeWhy />
      <Reviews />
      <PathologyBook />
      <GeneralXrayFooterContent />
    </div>
  );
};

export default GeneralXrayPage;
