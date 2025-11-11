import React from "react";
import "./Global.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import NavBar from "./Components/NavBar/NavBar";
import Homepage from "./Components/HomePage/Homepage";
import Footer from "./Components/Footer/Footer";
import ScrollTo from "./Components/ScrollTo/ScrollTo";
import HealthPackage from "./Components/HealthPackage/HealthPackage";
import ContactUs from "./Components/ContactUs/ContactUs";
import PathologyPage from "./Components/PathologyPage/PathologyPage";
import UltraSoundPage from "./Components/UltraSoundPage/UltraSoundPage";
import BookPopUp from "./Components/BookPopUp/BookPopUp";
import AboutUsPage from "./Components/AboutUsPage/AboutUsPage";
import XrayPage from "./Components/XrayPage/XrayPage";
import CardiologyPage from "./Components/CardiologyPage/CardiologyPage";
import RadiologyPage from "./Components/RadiologyPage/RadiologyPage";
import FetalScanPage from "./Components/FetalScanPage/FetalScanPage";
import DopplerScanPage from "./Components/DopplerScanPage/DopplerScanPage";
import GeneralXrayPage from "./Components/GeneralXrayPage/GeneralXrayPage";
import { HelmetProvider } from "react-helmet-async";
import DentalXrayPage from "./Components/DentalXrayPage/DentalXrayPage";
import EchoPage from "./Components/EchoPage/EchoPage";
import TmtPage from "./Components/TmtPage/TmtPage";
import EcgPage from "./Components/EcgPage.jsx/EcgPage";
import WhatsApp from "./Components/WhatsApp/WhatsApp";

const App = () => {
  return (
    <HelmetProvider>
      {" "}
      {/* Wrap the app in HelmetProvider */}
      <div>
        <BrowserRouter>
          <ScrollTo />
          <NavBar />
          <BookPopUp />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/health-packages" element={<HealthPackage />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route
              path="/pathology-test-in-bangalore-with-home-visit"
              element={<PathologyPage />}
            />
            <Route
              path="/ultrasound-scan-in-rajajinagar-bangalore"
              element={<UltraSoundPage />}
            />
            <Route
              path="/3d-and-4d-fetal-scan-in-rajajinagar-bangalore"
              element={<FetalScanPage />}
            />
            <Route
              path="/doppler-scan-in-rajajinagar-bangalore"
              element={<DopplerScanPage />}
            />
            <Route
              path="/x-ray-in-rajajinagar-bangalore"
              element={<XrayPage />}
            />
            <Route
              path="/general-x-ray-in-rajajinagar-bangalore"
              element={<GeneralXrayPage />}
            />
            <Route
              path="/opg-dental-x-ray-in-rajajinagar-bangalore"
              element={<DentalXrayPage />}
            />
            <Route
              path="/cardiology-test-in-rajajinagar-bangalore"
              element={<CardiologyPage />}
            />
            <Route
              path="/echo-test-in-rajajinagar-bangalore"
              element={<EchoPage />}
            />
            <Route
              path="/tmt-test-in-rajajinagar-bangalore"
              element={<TmtPage />}
            />
        
            <Route
              path="/ecg-test-in-rajajinagar-bangalore"
              element={<EcgPage />}
            />
                <Route
              path="/radiology-services-in-rajajinagar-bangalore"
              element={<RadiologyPage />}
            />
            <Route path="/about-us" element={<AboutUsPage />} />
          </Routes>
          <WhatsApp/>
          <Footer />
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
};

export default App;
