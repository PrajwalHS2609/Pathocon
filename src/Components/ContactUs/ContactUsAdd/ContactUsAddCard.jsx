import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./ContactUsAdd.css";

const ContactUsAddCard = (props) => {
  return (
    <div className="contactUsAddCard">
      <FontAwesomeIcon
        icon={props.icon}
        className="contactCardIcon"
      ></FontAwesomeIcon>
      <div>
        <h6>{props.head}</h6>
        <li>
          <a href={props.link1}>{props.txt1}</a>
        </li>
        <li>
          <a href={props.link2}>{props.txt2}</a>
        </li>
      </div>
    </div>
  );
};

export default ContactUsAddCard;
