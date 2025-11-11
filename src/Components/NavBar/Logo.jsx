import React from "react";
import "./NavBar.css";
import logo from "./../../assets/Logo.png";
import { Link } from "react-router-dom";
const Logo = () => {
  return (
    <div className="logoContainer">
      <Link to={"/"}>
        <img src={logo} alt="logo" />
      </Link>
    </div>
  );
};

export default Logo;
