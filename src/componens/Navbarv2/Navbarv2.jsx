import React from "react";
import "./Navbarv2.css";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import GitHubIcon from "@mui/icons-material/GitHub";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

const Navbarv2 = () => {
  return (
    <>
      <div className="wrapper-navbar2">
        <div className="nav2-content">
          {/* LOGO NAV LEFT START */}
          <div className="logos">
            <img className="logo" src="./assets/images/logo.png" alt="" />
            <div className="namelogo">
              <p>Yusup</p>
              <div className="logo-name">
                <a href="">
                  My App
                  <ArrowDropDownIcon className="logodown" />
                </a>
                <a href="">
                  V1.1
                  <ArrowDropDownIcon className="logodown" />
                </a>
              </div>
            </div>
          </div>
          {/* LOGO NAV LEFT END */}

          {/* NAVBAR RIGHT START */}
          <div className="rightnav">
            <button className="event">
              My App hanyalah iseng belaka sedangkan cintaku padamu itu nyata
              walaupun entah siapa
            </button>

            <button className="search">
              <SearchOutlinedIcon className="icon-search" />
              <p>Search...</p>
              <button>Ctrl+K</button>
            </button>

            <button className="github">
              <GitHubIcon />
            </button>
            <button className="notif">
              <NotificationsOutlinedIcon />
            </button>
            <button className="setting">
              <SettingsOutlinedIcon />
            </button>
          </div>
          {/* NAVBAR RIGHT END */}
        </div>
      </div>
    </>
  );
};

export default Navbarv2;
