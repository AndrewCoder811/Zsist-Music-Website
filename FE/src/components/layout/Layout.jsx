// src/components/Layout.jsx
import { useState } from "react";
import AudioPlayer from "../audio-section/AudioPlayer.jsx";
import HeaderSection from "../header-section/HeaderSection.jsx";
import "./Layout.css";
import DonateModal from "../modal/donate/DonateModal.jsx";
import WelcomeModal from "../modal/welcome/WelcomeModal.jsx";
import HeroSection from "../hero-section/HeroSection.jsx";

function Layout() {
  const [showPopup, setShowPopup] = useState(true);
  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const [showDonateModal, setShowDonateModal] = useState(false);
  const handleOpenDonate = () => setShowDonateModal(true);
  const handleCloseDonate = () => setShowDonateModal(false);

  return (
    <div className="layout-container">
      {/* Tự động hiện modal welcome và yêu cầu user đăng nhập */}
      {showPopup ? (
        <WelcomeModal onClose={handleClosePopup} />
      ) : (
        /* React Fragment - gộp nhiều thẻ jsx lại mà k cần div */
        <>
          {/* Donate Modal */}
          {showDonateModal && <DonateModal onClose={handleCloseDonate} />}
          <HeaderSection onDonateClick={handleOpenDonate} />
          <HeroSection
            coverArt="/assets/sample-cover.jpg"
            artist="Mespeace"
            songTitle="Bài Hát Yêu Thích"
            releaseDate="31/07/2025"
          />
          <div className="message">
            <br></br>
            <h1>Coming soon</h1>
            <h2>
              Trong thời gian gần tớ sẽ release bản official của web, sẽ có
              những điều thú vị đấy :3
            </h2>
          </div>
          <div className="audio-player">
            <AudioPlayer />
          </div>
        </>
      )}
    </div>
  );
}
export default Layout;
