import React from "react";

const HomeHeaderContent1 = () => {
  let handleAppointment = () => {
    document.querySelector(".bookPopUp").style.visibility = "visible";
  };
  return (
    <div className="homeHeaderContent1">
      {" "}
      <h1>Pathocon Diagnostics</h1>
      <p>
        Trusted Expertise in Healthcare Since 2001, Led by Dr. Keshav Murthy
        with 30 Years of Experience.
        <br />
        We specialize in Pathology, Sonography, X-Ray, Blood Testing, MRI, CT
        Scan, Doppler, ECG, TMT, PFT, Dental X-Ray, and Consultations. To make
        healthcare more accessible, we offer Home Visits throughout Bangalore,
        putting your well-being at the forefront of our service.
      </p>
      <div className="homeHeaderContentBtn">
        <button onClick={handleAppointment}>Make an Appointment</button>
        <button>
          <a href="tel:9845605376">Call Now</a>
        </button>
      </div>
    </div>
  );
};

export default HomeHeaderContent1;
