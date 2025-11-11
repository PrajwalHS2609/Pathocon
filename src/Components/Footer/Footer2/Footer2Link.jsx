import React from "react";
import "../Footer.css";
import { NavLink } from "react-router-dom";

const Footer2Link = () => {
  return (
    <div className="footer2Link">
      <ul>
        <h4>Links</h4>

        <li>
          <NavLink
            to={"/a"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/b"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Services
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/c"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Health Package
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/d"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Consultation
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/e"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Contact Us
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Footer2Link;
