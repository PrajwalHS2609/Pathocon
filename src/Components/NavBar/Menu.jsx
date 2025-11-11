import React, { useRef, useState } from "react";
import "./NavBar.css";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBarsStaggered,
  faX,
  faChevronDown,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
const Menu = () => {
  let [drop, setDrop] = useState(false);
  let dropRef = useRef();
  let dropRef2 = useRef();

  let innerDropRef = useRef();
  let xrayDropRef = useRef();
  let ultraDropRef = useRef();

  let showSideBar = () => {
    const sideBar = document.querySelector(".respMenu");
    sideBar.style.display = "flex";
  };
  let hideSideBar = () => {
    const sideBar = document.querySelector(".respMenu");
    sideBar.style.display = "none";
  };
  let handleDropDown = () => {
    if (!drop) {
      setDrop(true);
      dropRef.current.style.display = "flex";

      console.log("down");
    } else {
      setDrop(false);
      dropRef.current.style.display = "none";

      console.log("up");
    }
  };
  let handleDropDown2 = () => {
    if (!drop) {
      setDrop(true);
      dropRef2.current.style.display = "flex";

      console.log("down");
    } else {
      setDrop(false);
      dropRef2.current.style.display = "none";

      console.log("up");
    }
  };
  let handleInnerDrop = () => {
    if (!drop) {
      setDrop(true);
      innerDropRef.current.style.display = "none";
      console.log("down");
    } else {
      setDrop(false);
      innerDropRef.current.style.display = "flex";
      console.log("up");
    }
  };
  let handleXrayDrop = () => {
    if (!drop) {
      setDrop(true);
      xrayDropRef.current.style.display = "none";

      console.log("down");
    } else {
      setDrop(false);
      xrayDropRef.current.style.display = "flex";

      console.log("up");
    }
  };
  let handleUltraDrop = () => {
    if (!drop) {
      setDrop(true);
      ultraDropRef.current.style.display = "none";

      console.log("down");
    } else {
      setDrop(false);
      ultraDropRef.current.style.display = "flex";

      console.log("up");
    }
  };
  let handleAppointment = () => {
    document.querySelector(".bookPopUp").style.visibility = "visible";
  };
  return (
    <div className="menuContainer">
      <div className="menuContainerList">
        <li>
          <NavLink
            to={"/"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/about-us"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About Us
          </NavLink>
        </li>
        <li>
          <span className={({ isActive }) => (isActive ? "active" : "")}>
            Services
            <FontAwesomeIcon
              icon={faChevronDown}
              className="respMenuDropIcon"
              onClick={handleDropDown}
            ></FontAwesomeIcon>
          </span>
          <div className="menuDropDown">
            <li>
              <NavLink
                to={"/pathology-test-in-bangalore-with-home-visit"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Pathology
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/ultrasound-scan-in-rajajinagar-bangalore"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Ultrasound
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="menuDropIcon"
                ></FontAwesomeIcon>
              </NavLink>
              <div className="innerMenuDropDown">
                <li>
                  <NavLink
                    to={"/3d-and-4d-fetal-scan-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    3D & 4D Foetal Ultrasound
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/doppler-scan-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    {" "}
                    Doppler Scanning{" "}
                  </NavLink>
                </li>
              </div>
            </li>
            <li>
              <NavLink
                to={"/x-ray-in-rajajinagar-bangalore"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                X-Ray
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="menuDropIcon"
                ></FontAwesomeIcon>
              </NavLink>
              <div className="innerMenuDropDown">
                <li>
                  <NavLink
                    to={"/opg-dental-x-ray-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    Dental X-Ray (OPG){" "}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/general-x-ray-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    General X-Ray
                  </NavLink>
                </li>
              </div>
            </li>
            <li>
              <NavLink
                to={"/cardiology-test-in-rajajinagar-bangalore"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Cardiology
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="menuDropIcon"
                ></FontAwesomeIcon>
              </NavLink>
              <div className="innerMenuDropDown">
                <li>
                  <NavLink
                    to={"/ecg-test-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    ECG{" "}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/tmt-test-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    TMT{" "}
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to={"/echo-test-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    ECHO{" "}
                  </NavLink>
                </li>
              </div>
            </li>
            <li>
              <NavLink
                to={"/radiology-services-in-rajajinagar-bangalore"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Radiology Procedure
              </NavLink>
            </li>
          </div>
        </li>
        <li>
          <NavLink
            to={"/health-packages"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Health Package
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/consultation"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Consultation
            <FontAwesomeIcon
              icon={faChevronDown}
              className="respMenuDropIcon"
              onClick={handleDropDown}
            ></FontAwesomeIcon>
          </NavLink>
          <div className="menuDropDown">
            <li>
              <NavLink
                to={"/neurology"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Neurology
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/nephrology"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Nephrology
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/gynecology"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Gynecology
              </NavLink>
            </li>
            <li>
              <NavLink
                to={"/urology"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Urology
              </NavLink>
            </li>
          </div>
        </li>
        <li>
          <NavLink
            to={"/contact-us"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Contact Us
          </NavLink>
        </li>
        <button onClick={handleAppointment}>Book Appointment</button>
      </div>
      {/* ------------------------respMenuBar----------------------- */}
      <div className="respMenuBar">
        <FontAwesomeIcon
          icon={faBarsStaggered}
          className="respMenuIcon"
          onClick={showSideBar}
        ></FontAwesomeIcon>
      </div>
      <div className="respMenu">
        <div className="respMenuScroll">
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={hideSideBar}
            >
              Home
            </NavLink>
            <FontAwesomeIcon
              icon={faX}
              className="respMenuXIcon"
              onClick={hideSideBar}
            ></FontAwesomeIcon>
          </li>
          <li>
            <NavLink
              to={"/about-us"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={hideSideBar}
            >
              About Us
            </NavLink>
          </li>
          <li className="servList">
            <span>
              {" "}
              Services
              <FontAwesomeIcon
                icon={faChevronDown}
                className="respMenuDropIcon"
                onClick={handleDropDown}
              ></FontAwesomeIcon>
            </span>
            {/* -----------------------RespMenuDrop--------------------------------- */}
            <div className="respMenuDrop" ref={dropRef}>
              <li>
                {" "}
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="respMenuDropIcon"
                  onClick={handleDropDown}
                ></FontAwesomeIcon>{" "}
                <NavLink
                  to={"/pathology-test-in-bangalore-with-home-visit"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={hideSideBar}
                >
                  Pathology
                </NavLink>
              </li>
              <li className="cardiList">
                <span>
                  <NavLink
                    to={"/ultrasound-scan-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                    onClick={hideSideBar}
                  >
                    {" "}
                    3d & 4d Ultrasound
                  </NavLink>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    onClick={handleUltraDrop}
                    className="respMenuDropIcon"
                  ></FontAwesomeIcon>{" "}
                </span>
                <div className="innerRespMenuDropDown" ref={ultraDropRef}>
                  <li>
                    {" "}
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="respMenuDropIcon"
                    ></FontAwesomeIcon>{" "}
                    <NavLink
                      to={"/3d-and-4d-fetal-scan-in-rajajinagar-bangalore"}
                      className={({ isActive }) => (isActive ? "active" : "")}
                      onClick={hideSideBar}
                    >
                      3D & 4D Foetal Ultrasound
                    </NavLink>
                  </li>
                  <li>
                    {" "}
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="respMenuDropIcon"
                      onClick={handleDropDown}
                    ></FontAwesomeIcon>{" "}
                    <NavLink
                      to={"/doppler-scan-in-rajajinagar-bangalore"}
                      className={({ isActive }) => (isActive ? "active" : "")}
                      onClick={hideSideBar}
                    >
                      Doppler Scanning{" "}
                    </NavLink>
                  </li>
                </div>
              </li>
              {/* ------------------------------------------------------------------------ */}
              <li className="cardiList">
                <span>
                  {" "}
                  <NavLink
                    to={"/x-ray-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                    onClick={hideSideBar}
                  >
                    X-Ray
                  </NavLink>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    onClick={handleXrayDrop}
                    className="respMenuDropIcon"
                  ></FontAwesomeIcon>{" "}
                </span>
                <div className="innerRespMenuDropDown" ref={xrayDropRef}>
                  <li>
                    {" "}
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="respMenuDropIcon"
                    ></FontAwesomeIcon>{" "}
                    <NavLink
                      to={"/opg-dental-x-ray-in-rajajinagar-bangalore"}
                      className={({ isActive }) => (isActive ? "active" : "")}
                      onClick={hideSideBar}
                    >
                      Dental X-Ray (OPG)
                    </NavLink>
                  </li>
                  <li>
                    {" "}
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="respMenuDropIcon"
                      onClick={handleDropDown}
                    ></FontAwesomeIcon>{" "}
                    <NavLink
                      to={"/general-x-ray-in-rajajinagar-bangalore"}
                      className={({ isActive }) => (isActive ? "active" : "")}
                      onClick={hideSideBar}
                    >
                      General X-Ray
                    </NavLink>
                  </li>
                </div>
              </li>
              <li className="cardiList">
                <span>
                  {" "}
                  <NavLink
                    to={"/cardiology-test-in-rajajinagar-bangalore"}
                    className={({ isActive }) => (isActive ? "active" : "")}
                    onClick={hideSideBar}
                  >
                    Cardiology
                  </NavLink>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    onClick={handleInnerDrop}
                    className="respMenuDropIcon"
                  ></FontAwesomeIcon>{" "}
                </span>
                <div className="innerRespMenuDropDown" ref={innerDropRef}>
                  <li>
                    {" "}
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="respMenuDropIcon"
                    ></FontAwesomeIcon>{" "}
                    <NavLink
                      to={"/ecg-test-in-rajajinagar-bangalore"}
                      className={({ isActive }) => (isActive ? "active" : "")}
                      onClick={hideSideBar}
                    >
                      ECG
                    </NavLink>
                  </li>
                  <li>
                    {" "}
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="respMenuDropIcon"
                      onClick={handleDropDown}
                    ></FontAwesomeIcon>{" "}
                    <NavLink
                      to={"/tmt"}
                      className={({ isActive }) => (isActive ? "active" : "")}
                      onClick={hideSideBar}
                    >
                      TMT
                    </NavLink>
                  </li>
                  <li>
                    {" "}
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="respMenuDropIcon"
                      onClick={handleDropDown}
                    ></FontAwesomeIcon>{" "}
                    <NavLink
                      to={"/echo-test-in-rajajinagar-bangalore"}
                      className={({ isActive }) => (isActive ? "active" : "")}
                      onClick={hideSideBar}
                    >
                      ECHO
                    </NavLink>
                  </li>
                </div>
              </li>
              <li>
                {" "}
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="respMenuDropIcon"
                  onClick={handleDropDown}
                ></FontAwesomeIcon>{" "}
                <NavLink
                  to={"/radiology-services-in-rajajinagar-bangalore"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={hideSideBar}
                >
                  Radiology Procedure
                </NavLink>
              </li>
            </div>
          </li>
          <li>
            {" "}
            <NavLink
              to={"/health-packages"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={hideSideBar}
            >
              Health packages
            </NavLink>
          </li>
          <li className="servList">
            {" "}
            <span>
              {" "}
              Consultation{" "}
              <FontAwesomeIcon
                icon={faChevronDown}
                className="respMenuDropIcon"
                onClick={handleDropDown2}
              ></FontAwesomeIcon>{" "}
            </span>
            <div className="respMenuDrop" id="respMenuDrop2" ref={dropRef2}>
              <li>
                {" "}
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="respMenuDropIcon"
                  onClick={handleDropDown}
                ></FontAwesomeIcon>{" "}
                <NavLink
                  to={"/neurology"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={hideSideBar}
                >
                  Neurology
                </NavLink>
              </li>
              <li>
                {" "}
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="respMenuDropIcon"
                  onClick={handleDropDown}
                ></FontAwesomeIcon>{" "}
                <NavLink
                  to={"/pathology"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={hideSideBar}
                >
                  Nephrology
                </NavLink>
              </li>
              <li>
                {" "}
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="respMenuDropIcon"
                  onClick={handleDropDown}
                ></FontAwesomeIcon>{" "}
                <NavLink
                  to={"/pathology"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={hideSideBar}
                >
                  Gynecology
                </NavLink>
              </li>
              <li>
                {" "}
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="respMenuDropIcon"
                  onClick={handleDropDown}
                ></FontAwesomeIcon>{" "}
                <NavLink
                  to={"/pathology"}
                  className={({ isActive }) => (isActive ? "active" : "")}
                  onClick={hideSideBar}
                >
                  Urology
                </NavLink>
              </li>
            </div>
          </li>
          <li>
            {" "}
            <NavLink
              to={"/contact-us"}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={hideSideBar}
            >
              Contact Us
            </NavLink>
          </li>
        </div>
      </div>
    </div>
  );
};

export default Menu;
