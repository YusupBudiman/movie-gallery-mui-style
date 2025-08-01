import React from "react";
import "./Rightbar.css";

const Rightbar = () => {
  return (
    <>
      <div className="rightbar-wrapper">
        <div className="rightbar-content">
          <div className="rightbar-item">
            <button className="event-rightbar">Event ! 🌍</button>
            <h3>rightbar nih</h3>

            <a href="">content 1</a>
            <a href="">content 2</a>
            <a href="">content 3</a>
            <a href="">content 4</a>
            <a href="">content 5</a>
            <a href="">content 6</a>
            <a href="">content 7</a>
            <a href="">content 8</a>
            <a href="">content 9</a>

            <button className="right-sponsor">
              <img
                src="./assets/images/octopus.png"
                alt=""
                className="sponsor-image1"
              />
              <p>October</p>
            </button>
            <button className="right-sponsor">
              <img
                src="./assets/images/dropbox.png"
                alt=""
                className="sponsor-image2"
              />
              <p>Bluebox</p>
            </button>
            <button className="right-sponsor">
              <img
                src="./assets/images/wechat.png"
                alt=""
                className="sponsor-image3"
              />
              <p>Ngobrol</p>
            </button>
            <button className="right-newsponsor">
              Become a Diamond Sponsor
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Rightbar;
