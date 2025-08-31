import React, { useState } from "react";
import "./index.css";
import { IoMdMenu } from "react-icons/io";
import { MdClose } from "react-icons/md";
import { GiFeather } from "react-icons/gi";
import { IoMdContact } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoBagOutline } from "react-icons/io5";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? (
          <MdClose size={30} color="white" />
        ) : (
          <IoMdMenu size={30} color="white" />
        )}
      </div>
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <button className="monica-btn">WHICH MANUKA IS FOR ME?</button>
        </li>
        <li>Shop</li>
        <li>Explore</li>
      </ul>
      <GiFeather />
      <h1>N E W Z E A L A N D H O N E Y CO.</h1>
      <ul className="nav-links lower-devices">
        <li>About</li>
        <li>Rewards</li>
        <li>Contact</li>
      </ul>
      <IoMdContact />
      <CiSearch />
      <IoBagOutline />
    </nav>
  );
};

export default Navbar;
