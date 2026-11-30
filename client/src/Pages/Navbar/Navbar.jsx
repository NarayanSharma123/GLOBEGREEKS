import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaSearch, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const isLoggedIn = Boolean(localStorage.getItem("jwt"));
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search?query=${search}`);
  };

  const logout = () => {
    localStorage.removeItem("jwt");
    navigate("/user/login");
    window.location.reload();
  };

  const navLinks = [
    { name: "Home", path: "/", show: true },
    { name: "Blogs", path: "/blogs", show: true },
    { name: "Profile", path: "/profile", show: isLoggedIn },
    { name: "About", path: "/about", show: true },
    { name: "Contact", path: "/contact", show: true },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 z-[100] w-full border-b border-[#303030] bg-[#121212]/95 shadow-lg shadow-black/10 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[76px] w-full max-w-[1600px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <img
              src="./Globegreeks logo 1.png"
              alt="GLOBEGREEKS Logo"
              className="h-10 w-10 object-contain sm:h-11 sm:w-11"
            />

            <span className="hidden text-lg font-extrabold tracking-tight text-[#F5F5F5] sm:block lg:text-xl">
              GLOBE<span className="text-[#FF6B00]">GREEKS</span>
            </span>
          </Link>

          {/* Search Box */}
          <form
            className="mx-1 w-full max-w-[230px] sm:mx-3 sm:max-w-[320px] md:max-w-[280px] lg:max-w-[360px]"
            onSubmit={handleSearch}
          >
            <div className="group relative">
              <input
                type="text"
                placeholder="Search article by topic, category tags..."
                className="w-full rounded-full border border-[#303030] bg-[#1E1E1E] py-2.5 pl-4 pr-10 text-xs text-[#F5F5F5] outline-none transition-all duration-300 placeholder:text-[#858585] focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 sm:text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <button
                type="submit"
                aria-label="Search blogs"
                className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#B3B3B3] transition hover:bg-[#FF6B00] hover:text-white"
              >
                <FaSearch className="text-xs" />
              </button>
            </div>
          </form>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-5 whitespace-nowrap font-medium lg:flex xl:gap-7">
            {navLinks
              .filter((link) => link.show)
              .map((link) => {
                const isActive = location.pathname === link.path;

                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className={`relative py-2 text-sm transition-colors ${
                        isActive
                          ? "text-[#FF6B00]"
                          : "text-[#B3B3B3] hover:text-[#FF8C42]"
                      }`}
                    >
                      {link.name}

                      {isActive && (
                        <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#FF6B00]" />
                      )}
                    </Link>
                  </li>
                );
              })}
          </ul>

          {/* Desktop Auth Buttons */}
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            {isLoggedIn ? (
              <button
                type="button"
                className="rounded-lg border border-[#48251C] bg-[#251714] px-4 py-2.5 text-sm font-semibold text-[#FF8C42] transition duration-300 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
                onClick={logout}
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="rounded-lg border border-[#404040] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#F5F5F5] transition duration-300 hover:border-[#FF6B00] hover:text-[#FF8C42] cursor-pointer"
                  onClick={() => navigate("/user/login")}
                >
                  Login
                </button>

                <button
                  type="button"
                  className="rounded-lg bg-[#FF6B00] px-4 py-2.5 text-sm font-bold text-[#121212] shadow-md shadow-[#FF6B00]/10 transition duration-300 hover:bg-[#FF8C42] hover:shadow-[#FF6B00]/20 active:scale-95 cursor-pointer"
                  onClick={() => navigate("/user/signup")}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#303030] bg-[#1E1E1E] text-xl text-[#FF8C42] transition hover:border-[#FF6B00] md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile / Tablet Menu */}

        {menuOpen && (
          <div className="absolute left-0 top-full w-full border-b border-[#303030] bg-[#181818] shadow-xl shadow-black/30 animate__animated animate__fadeInDown lg:hidden">
            <div className="mx-auto flex max-w-[1600px] flex-col gap-1 px-5 py-5 sm:px-8">
              {/* Navigation Links */}
              {navLinks
                .filter((link) => link.show)
                .map((link) => {
                  const isActive = location.pathname === link.path;

                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-lg px-4 py-3 text-sm transition ${
                        isActive
                          ? "bg-[#FF6B00]/10 font-semibold text-[#FF8C42]"
                          : "text-[#B3B3B3] hover:bg-[#252525] hover:text-[#FF8C42]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

              {/* Authentication Buttons */}
              <div className="mt-4 flex gap-3 border-t border-[#303030] pt-4">
                {isLoggedIn ? (
                  <button
                    type="button"
                    className="w-full rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="flex-1 cursor-pointer rounded-lg border border-[#404040] px-4 py-3 text-sm font-semibold text-[#F5F5F5] transition hover:border-[#FF6B00] hover:text-[#FF8C42]"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate("/user/login");
                      }}
                    >
                      Login
                    </button>

                    <button
                      type="button"
                      className="flex-1 cursor-pointer rounded-lg bg-[#FF6B00] px-4 py-3 text-sm font-bold text-[#121212] transition hover:bg-[#FF8C42] active:scale-95"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate("/user/signup");
                      }}
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Navbar Spacer */}
      <div className="h-[76px]" />
    </>
  );
};

export default Navbar;
