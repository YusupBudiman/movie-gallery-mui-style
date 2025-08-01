import React from "react";
import Navbarv2 from "../componens/Navbarv2/Navbarv2";
import Sidebar from "../componens/Sidebar/Sidebar";
import MainContent from "../componens/MainContent/MainContent";
import Rightbar from "../componens/Rightbar/Rightbar";
import Footer from "../componens/Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbarv2 />
      <Sidebar />
      <div className="container">
        <MainContent />
        <Rightbar />
      </div>
      <Footer />
    </>
  );
};

export default Home;
