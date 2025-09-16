import React from "react";
import "./HeroSection.css";
import CoverArt from "/src/assets/MeAndMom2.jpg";

function HeroSection(coverArt, artist, releaseDate, songTitle) {
  return (
    <div className="hero-section">
      <div className="cover-art">
        <img src={CoverArt} alt="Cover Art" />
      </div>
      <div className="song-info">
        <h2 className="song-title">{songTitle}</h2>
        <p className="artist-name">{artist}</p>
        <p className="release-date">Phát hành: {releaseDate}</p>
      </div>
    </div>
  );
}

export default HeroSection;
