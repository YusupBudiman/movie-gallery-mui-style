import React, { useState } from "react";
import "./ContentHelp.css";

const ContentHelp = () => {
  const [thisHelp, setHelp] = useState("none");
  const handleHelp = () => {
    setHelp((thisHelp) => !thisHelp);
  };

  let toggleHelp = thisHelp ? "none" : "flex"

  return (
    <>
      <div className="help-wrapper">
        <div className="help-content">
          <h3>Pusat Bantuan</h3>
          <div className="help-list">
            <button onClick={handleHelp}>Cara Daftar </button>
            <a href="" style={{ display: `${toggleHelp}` }}>
              <p>
                Cara Daftar
                <div className="cara-daftar-content">
                  <h3>Cara Daftar</h3>
                  <p>1. anda harus memasuki website terlebih dahulu</p>
                  <img src="./assets/images/apple.png" alt="" />
                  <p>2. anda harus memasuki website terlebih dahulu</p>
                </div>
              </p>
              {thisHelp ? "none" : "flex"}
            </a>

            <a href="">Cara Login</a>
            <a href="">Cara Pembayaran</a>
            <a href="">Cara Menonton Film yang sudah dibeli</a>
            <a href="">Cara Menggunakan Voucher</a>
            <a href="">Cara Cek Status Transaksi</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContentHelp;
