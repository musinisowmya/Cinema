import React from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-center gap-6 p-4">
      {/* Logo */}
      <img className="w-[50px]" src={logo} alt="Logo" />

      {/* Links */}
      <div className="flex gap-4">
        <Link
          to="/"
          className="text-blue-600 text-2xl font-extrabold"
        >
          Movie
        </Link>

        <Link
          to="/watchlist"
          className="text-blue-600 text-2xl font-extrabold"
        >
          Watchlist
        </Link>
      </div>
    </div>
  );
};

export default Navbar;