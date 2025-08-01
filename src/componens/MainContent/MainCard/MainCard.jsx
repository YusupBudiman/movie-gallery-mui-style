import React, { useEffect, useState } from "react";
import "./MainCard.css";
import StarIcon from "@mui/icons-material/Star";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewArrayIcon from "@mui/icons-material/ViewArray";
import { Preview } from "@mui/icons-material";
const MainCard = () => {
  const [Mode, changeMode] = useState("nowrap");

  function handleClick() {
    changeMode((Mode) => !Mode);
  }

  let toggleClassCheck = Mode ? "nowrap" : "wrap";

  return (
    <>
      <div className="card-wrapper">
        <div className="style-card-btn">
          <button onClick={handleClick}>
            <p>Display</p>
            {Mode ? <ViewArrayIcon /> : <ViewModuleIcon />}
          </button>
        </div>
        <div
          className="card-content"
          style={{ flexWrap: `${toggleClassCheck}` }}
        >
          {/* CARD MOVIE SECTION */}
          <a href="#" className="card-main">
            <img
              src="./assets/images/movies-image/inception.jpg"
              alt="movie1"
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Inception</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>Informasi film inception dada dadada </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/starwar.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Star Wars : The Rise of Star Walker</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/joker.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Joker</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/gozilla.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Godzilla</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/starwar2.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Star Wars : The Last Jedi</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/lordring.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Lord of The Ringd</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/jurassicpark.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Jurassic Park</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/avenger.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Avengers : End Game</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/john.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>John</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/wednesday.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Wednesday</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>

          <a href="" className="card-main">
            <img
              src="./assets/images/movies-image/alien2.jpg"
              alt=""
              className="card-image"
            />
            <div className="deskripsi-movie">
              <div className="rate-movie">
                <h3>Alien 2</h3>
                <div className="rate">
                  <StarIcon style={{ fontSize: "14px" }} />
                  <p>4.9</p>
                </div>
              </div>
              <p>
                Informasi film masukan disini jangan ditempat lain ya ntar
                berantakan
              </p>
            </div>
            <div className="view-movie">
              <button>View</button>
            </div>
          </a>
          {/* CARD MOVIE END SECTION */}
        </div>
      </div>
    </>
  );
};

export default MainCard;
