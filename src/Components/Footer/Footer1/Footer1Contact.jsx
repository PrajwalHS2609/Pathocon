import React from "react";
import "../Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhoneVolume,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faLinkedin,
  faPinterest,
} from "@fortawesome/free-brands-svg-icons";
const Footer1Contact = () => {
  return (
    <div className="footer1Contact">
      <li>
        <FontAwesomeIcon
          icon={faLocationDot}
          className="footerSubIcon"
        ></FontAwesomeIcon>
        <div>
          <h4>Address</h4>
          <p>India</p>
        </div>
      </li>
      <li>
        {" "}
        <FontAwesomeIcon
          icon={faPhoneVolume}
          className="footerSubIcon"
        ></FontAwesomeIcon>
        <div>
          <h4>Contact Us</h4>
          <p>
            <a href="phone:9845605376">+91 9845605376</a>
          </p>
        </div>
      </li>
      <li>
        {" "}
        <FontAwesomeIcon
          icon={faEnvelope}
          className="footerSubIcon"
        ></FontAwesomeIcon>
        <div>
          <h4>Email Us</h4>
          <p>
            <a href="mailto:pathocondiagnostics@gmail.com">
              pathocondiagnostics@gmail.com
            </a>
          </p>
        </div>
      </li>
      <li>
        {" "}
        <div className="footerSocialMedia">
          <h4>Social Media</h4>
          <p>
            <li>
              <a href="">
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="footerSocialIcon"
                ></FontAwesomeIcon>
              </a>
            </li>
            <li>
              <a href="">
                {" "}
                <FontAwesomeIcon
                  icon={faTwitter}
                  className="footerSocialIcon"
                ></FontAwesomeIcon>
              </a>
            </li>
            <li>
              <a href="">
                {" "}
                <FontAwesomeIcon
                  icon={faInstagram}
                  className="footerSocialIcon"
                ></FontAwesomeIcon>
              </a>
            </li>
            <li>
              <a href="">
                {" "}
                <FontAwesomeIcon
                  icon={faLinkedin}
                  className="footerSocialIcon"
                ></FontAwesomeIcon>
              </a>
            </li>
            <li>
              <a href="">
                {" "}
                <FontAwesomeIcon
                  icon={faPinterest}
                  className="footerSocialIcon"
                ></FontAwesomeIcon>
              </a>
            </li>
          </p>
        </div>
      </li>
    </div>
  );
};

export default Footer1Contact;
