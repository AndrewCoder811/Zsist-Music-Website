import React, { useEffect, useRef, useState } from "react";
import audioPath from "/src/assets/beat.mp3";
import CoverArt from "/src/assets/MeAndMom2.jpg";
import {
  FaRegCirclePlay,
  FaRegCirclePause,
  FaAngleLeft,
  FaChevronRight,
  FaPlay,
  FaHeart,
} from "react-icons/fa6";
import { CiSquareChevLeft, CiSquareChevRight } from "react-icons/ci";
import "./AudioPlayer.css";
import {
  FaChevronCircleRight,
  FaRegCaretSquareRight,
  FaVolumeDown,
} from "react-icons/fa";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { IoHeartOutline } from "react-icons/io5";

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

function AudioPlayer() {
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
    };
  }, []);

  const handleSeek = (e) => {
    const seek = (e.target.value / 100) * duration;
    audioRef.current.currentTime = seek;
    setCurrentTime(seek);
  };

  return (
    <div className="audio-wrapper">
      <div
        className={`audioSection-container ${isCollapsed ? "collapsed" : ""}`}
      >
        {/* Collapse Icon */}
        <div
          className="collapse-icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? (
            <MdChevronLeft size={55} />
          ) : (
            <MdChevronRight size={55} />
          )}
        </div>

        {/* Khi collapsed, chỉ show song-info */}
        {isCollapsed ? (
          /* isCollapsed ban đầu là true */
          <div className="song-info collapsed-info">
            <div className="title">Ước Mơ Của Mẹ</div>
            <div className="artist">- Mespeace -</div>
          </div>
        ) : (
          /* khi isCollapsed là false */
          <>
            {/* LEFT: Cover Art + Info */}
            <div className="audioSection-left">
              <div className="cover-wrapper">
                <img src={CoverArt} alt="cover" className="cover-art" />
              </div>
              <div className="song-info">
                <div className="title">Ước mơ của mẹ</div>
                <div className="artist">- Mespeace -</div>
              </div>
            </div>

            {/* RIGHT: Progress + Volume */}
            <div className="audioSection-right">
              <div className="time-info">
                <span className="timer">{formatTime(currentTime)}</span>
              </div>
              <div className="progress-wrapper">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={(currentTime / duration) * 100 || 0}
                  onChange={handleSeek}
                  className="progress-bar"
                />
              </div>
              <span className="timer-info">
                <span className="timer">
                  -{formatTime(duration - currentTime)}
                </span>
              </span>
              <div className="control">
                <FaPlay size={20} className="icon-btn" />
                <FaHeart size={20} className="icon-btn" />
                <FaVolumeDown size={20} className="icon-btn" />
              </div>
            </div>
          </>
        )}

        <audio ref={audioRef} src={audioPath} preload="metadata" />
      </div>
    </div>
  );
}

export default AudioPlayer;
