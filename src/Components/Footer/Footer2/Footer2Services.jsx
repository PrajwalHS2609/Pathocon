import React from "react";
import { NavLink } from "react-router-dom";

const Footer2Services = () => {
  return (
    <div className="footer2Link">
      <ul>
        <h4>Our Services</h4>

        <li>
          <NavLink
            to={"/a"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Pathology{" "}
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/d"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            3d & 4d Ultrasound
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/b"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            X-Ray
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/c"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Cardiology{" "}
          </NavLink>
          <ul>
            <li>
              {" "}
              <NavLink
                to={"/radiology"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                ECG{" "}
              </NavLink>
            </li>
            <li>
              {" "}
              <NavLink
                to={"/radiology"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                TMT{" "}
              </NavLink>
            </li>
            <li>
              {" "}
              <NavLink
                to={"/radiology"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                ECHO{" "}
              </NavLink>
            </li>
          </ul>
        </li>
        <li>
          {" "}
          <NavLink
            to={"/radiology"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Radiology Procedure
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Footer2Services;
