import React from "react";
import "./Sidebar.css";
import AdjustOutlinedIcon from "@mui/icons-material/AdjustOutlined";

const Sidebar = () => {
  return (
    <>
      <div className="sidebar-wrapper">
        <div className="strip"></div>

        <div className="sidebar-content">
          <h3>Menu</h3>
          <a href="/" className="sidebar-item">
            Home
          </a>

          <a href="#" className="sidebar-item">
            Trending Movies
          </a>

          <a href="#" className="sidebar-item">
            Series
          </a>

          <a href="#" className="sidebar-item">
            My List
          </a>

          <a href="#" className="sidebar-item">
            History
          </a>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
