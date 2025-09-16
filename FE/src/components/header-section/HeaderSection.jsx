// src/components/Header.jsx
import React from "react";
import { FaSearch } from "react-icons/fa";
import "./HeaderSection.css";
import { CiUser } from "react-icons/ci";
import { IoMdSearch } from "react-icons/io";

function HeaderSection({ onDonateClick }) {
  return (
    <header className="header-container">
      <div className="header-left">
        <nav className="nav-links">
          <a href="#">Trang Chủ</a>
          <a href="#">Ủng Hộ</a>
          <a href="#">About Me</a>
          <a href="#">Comments</a>
        </nav>
      </div>
      <div className="header-center">
        <div className="logo">
          <p>Logo mespeace</p>
        </div>
      </div>
      <div className="header-right">
        <button className="donate-btn" onClick={onDonateClick}>
          Donate
        </button>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search lyrics, artists..."
            className="search-box-input"
          />
          <IoMdSearch />
        </div>
      </div>
    </header>
  );
}

export default HeaderSection;
