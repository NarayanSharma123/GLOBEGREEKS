import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const isLoggedIn = Boolean(localStorage.getItem("jwt"));
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search?query=${search}`);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    window.location.href = "/user/login";
  };

  return (
    <nav className="w-full bg-white dark:bg-[#020617] z-58 shadow-md px-6 py-3 flex items-center justify-between fixed top-10 sm:top-10 border-b border-gray-200 dark:border-gray-800 border-b-2">
      {/* Logo */}
      <div className="flex items-center gap-1">
        <img
          src="./app_logo-removebg.png"
          alt="GLOBEGREEKS Logo"
          className="sm:w-12 sm:h-10 w-10 h-10"
        />
        <span className="text-xl font-bold text-gray-800 dark:text-gray-200 hidden sm:block md:hidden lg:block">
          GLOBEGREEKS
        </span>
      </div>

      {/* Search Box */}
      <form className="w-1/2 md:w-1/3 mx-4" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search blogs..."
          className="w-full text-xs sm:text-sm px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-full outline-none
      bg-white dark:bg-[#0F172A]
      text-gray-800 dark:text-gray-200
      placeholder-gray-500 dark:placeholder-gray-400
      focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-6 font-medium text-gray-700 dark:text-gray-200">
        <Link to={"/"}>
          <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
            Home
          </li>
        </Link>

        <Link to={"/blogs"}>
          <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
            Blogs
          </li>
        </Link>

        {isLoggedIn && (
          <Link to={"/profile"}>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Profile
            </li>
          </Link>
        )}

        <Link to={"/about"}>
          <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
            About
          </li>
        </Link>

        <Link to={"/contact"}>
          <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
            Contact
          </li>
        </Link>
      </ul>

      {/* Desktop Auth Button */}
      <div className="hidden md:block">
        {isLoggedIn ? (
          <button
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full transition cursor-pointer"
            onClick={logout}
          >
            Logout
          </button>
        ) : (
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition cursor-pointer"
            onClick={() => navigate("/user/signup")}
          >
            Login / Signup
          </button>
        )}
      </div>

      {/* Hamburger Icon */}
      <div className="md:hidden text-2xl cursor-pointer">
        {menuOpen ? (
          <FaTimes
            className="animate__animated animate__flip text-gray-800 dark:text-white"
            onClick={() => setMenuOpen(false)}
          />
        ) : (
          <FaBars
            className="animate__animated animate__flip text-gray-800 dark:text-white"
            onClick={() => setMenuOpen(true)}
          />
        )}
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white dark:bg-[#020617] border-t border-gray-200 dark:border-gray-800 shadow-md md:hidden flex flex-col items-start px-6 py-4 gap-4 font-medium text-gray-700 dark:text-gray-200 animate__animated animate__backInDown">
          <Link to={"/"} onClick={() => setMenuOpen(false)}>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Home
            </li>
          </Link>

          <Link to={"/blogs"} onClick={() => setMenuOpen(false)}>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Blogs
            </li>
          </Link>

          {isLoggedIn && (
            <Link to={"/profile"} onClick={() => setMenuOpen(false)}>
              <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                Profile
              </li>
            </Link>
          )}

          <Link to={"/about"} onClick={() => setMenuOpen(false)}>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              About
            </li>
          </Link>

          <Link to={"/contact"} onClick={() => setMenuOpen(false)}>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
              Contact
            </li>
          </Link>

          {isLoggedIn ? (
            <button
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full transition cursor-pointer w-full"
              onClick={logout}
            >
              Logout
            </button>
          ) : (
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition cursor-pointer w-full"
              onClick={() => navigate("/user/signup")}
            >
              Login / Signup
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
