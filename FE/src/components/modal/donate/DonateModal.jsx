import React from "react";
import "./DonateModal.css";
import qrBank from "/src/assets/qrbank.jpg";

function DonateModal({ onClose }) {
  return (
    <div className="donate-modal-overlay">
      <div className="donate-modal">
        <button className="close-button" onClick={onClose}>
          X
        </button>
        <div className="modal-content">
          <div className="title">
            <h1>Góc Donate 😗</h1>
          </div>
          <div className="first-message">
            <p>Nếu bạn muốn ủng hộ tớ</p>
          </div>

          <div className="main-message">
            <p>
              Trong tương lai gần, Trúc sẽ phát triển web với ra thêm sản phẩm
              âm nhạc tại đây 😀
            </p>
            <br></br>
            <p>Tấm lòng của bạn sẽ là nguồn động lực to lớn dành cho tớ ☺️</p>
          </div>
          <div>
            <img src={qrBank} alt="QR Ủng Hộ" className="qr-image" />
            <p>- QR ngân hàng của Trúc -</p>
          </div>

          <div className="end-message">
            <p>Cảm ơn bạn đã ghé qua và nghe nhạc của mình 💖</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonateModal;
