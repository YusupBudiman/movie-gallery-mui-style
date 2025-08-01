import React from "react";
import Navbarv2 from "../componens/Navbarv2/Navbarv2";
import Sidebar from "../componens/Sidebar/Sidebar";
import Rightbar from "../componens/Rightbar/Rightbar";
import Footer from "../componens/Footer/Footer";
import ContentHelp from "../componens/ContentHelp/ContentHelp";

const Help = () => {
  return (
    <>
      <Navbarv2 />
      <Sidebar />
      <div className="container">
        <ContentHelp />
        <Rightbar />
      </div>
      <Footer />
    </>
  );
};

export default Help;
