import React from "react";
import "./MainContent.css";
import MainCard from "./MainCard/MainCard";

const MainContent = () => {
  return (
    <>
      <div className="main-wrapper">
        <div className="main-content">
          <h3>Cinema XII</h3>
          <p>Nonton dirumah memang paling asik!</p>
        </div>
        <MainCard />
      </div>
    </>
  );
};

export default MainContent;
