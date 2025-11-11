import React from "react";
import ContactUsAddCard from "./ContactUsAddCard";
import "./ContactUsAdd.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
const ContactUsAdd = () => {
  return (
    <div className="contactUsAdd">
      <div className="contactUsAddWrapper1">
        <ContactUsAddCard
          icon={faPhone}
          head="Call Us"
          txt1="+91 9845605376"
          link1="tel:9845605376"
          txt2="+91 9916443606"
          link2="tel:9916443606"
        />
        <ContactUsAddCard
          icon={faEnvelope}
          head="Email Us"
          txt1="pathocondiagnostics@gmail.com"
          link1="mailto:pathocondiagnostics@gmail.com"
        />
      </div>
      <div className="contactUsAddWrapper2">
        <div className="contactUsAddContent1">
          <FontAwesomeIcon
            icon={faLocationDot}
            className="contactCardIcon1"
          ></FontAwesomeIcon>

          <div>
            <h6>Our Location</h6>
            <p>
              Pathocon Diagnostics, 1st R Block, Rajaji Nagar, 10, A/A-1, Chord
              Rd, Mahalakshmi Layout, Bengaluru, Karnataka 560010
            </p>
            <a href="">
              <button>Get Direction</button>
            </a>
          </div>
        </div>
        <div className="contactUsAddContent2">
          <img
            src="https://img.freepik.com/free-photo/contact-register-feedback-support-help-concept_53876-124243.jpg?ga=GA1.1.798303094.1721912336&semt=ais_hybrid"
            alt=""
          />
          <img
            src="https://img.freepik.com/premium-photo/customer-service-representative-professional-customer-support-aftersales-service-phone_71956-31413.jpg?ga=GA1.1.798303094.1721912336&semt=ais_hybrid"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default ContactUsAdd;
