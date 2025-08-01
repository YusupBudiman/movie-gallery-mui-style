import React from "react";
import "./MobileNavbar.css";
import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import AddShoppingCartOutlinedIcon from "@mui/icons-material/AddShoppingCartOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

const MobileNavbar = ({ isOpen, toggleMenu }) => {
  return (
    <div
      className={`mobile-menu ${isOpen ? "active" : ""}`}
      onClick={toggleMenu}
    >
      <div className="mobile-menu-container">
        <ul>
          <li>
            <a href="" className="menu-mobile">
              <img
                src="./assets/images/logos.png"
                alt=""
                className="home-nav"
              />
              <p>Home</p>
            </a>
          </li>
          <li>
            <a href="" className="menu-mobile">
              <span className="mobile-nav-icon">
                <SensorsOutlinedIcon />
              </span>
              <p>Live</p>
            </a>
          </li>
          <li>
            <a href="" className="menu-mobile">
              <span className="mobile-nav-icon">
                <SmsOutlinedIcon />
              </span>
              <p>Pesan</p>
            </a>
          </li>
          <li>
            <a href="" className="menu-mobile">
              <span className="mobile-nav-icon">
                <AddShoppingCartOutlinedIcon />
              </span>
              <p>Troli</p>
            </a>
          </li>
          <li>
            <a href="" className="menu-mobile">
              <span className="mobile-nav-icon">
                <AccountCircleOutlinedIcon />
              </span>
              <p>Akun</p>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default MobileNavbar;
