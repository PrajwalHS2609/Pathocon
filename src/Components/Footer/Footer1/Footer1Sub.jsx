import React from "react";
import "../Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelopeOpenText } from "@fortawesome/free-solid-svg-icons";
const Footer1Sub = () => {
  let handleFooterSubmit = (e) => {
    e.prevent.default();
  };
  return (
    <div className="footer1Sub">
      <h3>
        <FontAwesomeIcon
          icon={faEnvelopeOpenText}
          className="footerSubIcon"
        ></FontAwesomeIcon>
        Get fresh health tips and alerts in your inbox.
      </h3>
      <p>
        great way to stay updated about latest health tips, alerts and
        enhancements.
      </p>
      <div className="footer1SubContent">
        <form action="">
          {" "}
          <input type="email" placeholder="You Email Address...." />
          <button onClick={handleFooterSubmit}>Contact Us</button>
        </form>
      </div>
    </div>
  );
};

export default Footer1Sub;
