import React from "react";
import "./Footer.css";
const Footer = () => {
  return (
    <>
      <div className="footer-wrapper">
        <div className="footer-content">
          <div className="footer-column">
            <div className="footer-top">
              <div className="top-line1">
                <h3>Perusahaan</h3>
                <a href="">Tentang Aplikasi</a>
                <a href="">Syarat Pengguna</a>
                <a href="">kebijakan Privasi</a>
                <a href="">Masukkan</a>
              </div>

              <div className="top-line2">
                <h3>Butuh Bantuan ?</h3>
                <a href="/help">Pusat Bantuan</a>
              </div>

              <div className="top-line3">
                <h3>News Letter</h3>
                <p>Mau terhubung terus dengan kami?</p>
                <p>isi emailmu dibawah sini ya</p>
                <div className="btn-email">
                  <input type="text" />
                  <button>Subscribe</button>
                </div>
              </div>

              <div className="top-line4">
                <h3>Terhubung dengan Kami</h3>
                <div className="btn-appstore">
                  <button>
                    <img
                      src="./assets/images/google-play.png"
                      alt=""
                      className="footer-icon-google"
                    />
                    <div className="text-store">
                      <p>Get It On</p> <h3>Google Play</h3>
                    </div>
                  </button>

                  <button>
                    <img
                      src="./assets/images/apple.png"
                      alt=""
                      className="footer-icon-apple"
                    />
                    <div className="text-store">
                      <p>Download on the</p>
                      <h3>App Store</h3>
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>©️2024 Aplikasi dan semua perusahaan terkait</p>
              <p>Hak cipta dilindungi barbarian king</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
