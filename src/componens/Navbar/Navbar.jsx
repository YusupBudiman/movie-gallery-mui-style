import React, { useState } from "react";
import "./Navbar.css";
import MobileNavbar from "./MobileNavbar/MobileNavbar";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from '@mui/icons-material/MenuOpen';

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  return (
    <>
      <MobileNavbar isOpen={openMenu} toggleMenu={toggleMenu} />

      <div className="nav-wrapper">
        <div className="nav-content">
          <img src="./assets/images/logos.png" alt="" className="logo" />
          <ul>
            <li>
              <a href="" className="menu-item">
                Home
              </a>
            </li>
            <li>
              <a href="" className="menu-item">
                Skills
              </a>
            </li>
            <li className="dropdown">
              <a href="" className="dropdown-nav">
                History
              </a>
              <div className="dropdown-item">
                <a href="">SD</a>
                <a href="">SMP</a>
                <a href="">SMA</a>
              </div>
            </li>
            <li>
              <a href="" className="menu-item">
                Contact
              </a>
            </li>
            <input type="text" />
          </ul>

          <button className="menu-btn" onClick={toggleMenu}>
            <span>
              {openMenu ? <MenuOpenIcon/> : <MenuIcon/>}
            </span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
