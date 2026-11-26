import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiArrowUpRight, FiGlobe, FiHeart } from "react-icons/fi";
import AdContainer from "../Ads/AdContainer";

const Footer = () => {
  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  const linkClass =
    "inline-flex items-center text-sm text-[#B3B3B3] transition-colors duration-200 hover:text-[#FF8C42]";

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/riseafterfailure01/",
      icon: FaInstagram,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@RiseAfterFailure-01",
      icon: FaYoutube,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/narayan-bhojak-b01b533a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      icon: FaLinkedinIn,
    },
  ];

  return (
    <>
      <footer className="relative mt-16 border-t border-[#303030] bg-[#121212] text-[#B3B3B3]">
        {/* Top Accent */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#FF6B00]/60 to-transparent" />

        <div className="mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-8 sm:pt-14">
          {/* Main Footer */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {/* Brand */}
            <div>
              <Link to="/" className="group inline-flex items-center gap-2">
                <span className="flex h-15 w-15 items-center justify-center rounded-xl bg-[#FF6B00] text-xl font-black text-[#121212] transition-transform duration-200 group-hover:scale-105">
                  <img
                    src="./Globegreeks logo 1.png"
                    alt="GLOBEGREEKS Logo"
                    className="h-full w-full object-contain"
                  />
                </span>

                <span className="text-2xl font-extrabold tracking-tight text-[#F5F5F5] uppercase">
                  Globe<span className="text-[#FF6B00]">Greeks</span>
                </span>
              </Link>

              <p className="mt-5 max-w-xs text-sm leading-7 text-[#858585]">
                A place for ideas, knowledge, and creativity. Discover
                meaningful stories and explore perspectives from around the
                world.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#181818] px-3 py-2 text-xs text-[#B3B3B3]">
                <FiGlobe className="text-[#FF8C42]" />
                Ideas without boundaries.
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[#F5F5F5]">
                Quick Links
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link to="/" className={linkClass}>
                    Home
                  </Link>
                </li>

                <li>
                  <Link to="/blogs" className={linkClass}>
                    Explore Blogs
                  </Link>
                </li>

                {isLoggedIn && (
                  <li>
                    <Link to="/profile" className={linkClass}>
                      Profile
                    </Link>
                  </li>
                )}

                <li>
                  <Link to="/about" className={linkClass}>
                    About GlobeGreeks
                  </Link>
                </li>

                <li>
                  <Link to="/contact" className={linkClass}>
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[#F5F5F5]">
                Resources
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link to="/privacy-policy" className={linkClass}>
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link to="/terms-conditions" className={linkClass}>
                    Terms & Conditions
                  </Link>
                </li>

                <li>
                  <Link to="/help-center" className={linkClass}>
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[#F5F5F5]">
                Follow Us
              </h3>

              <p className="mb-5 max-w-xs text-sm leading-6 text-[#858585]">
                Stay connected and keep discovering new ideas with GlobeGreeks.
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks
                  .filter(({ url }) => url?.trim())
                  .map(({ name, url, icon: Icon }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${name}`}
                      title={name}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303030] bg-[#181818] text-[#B3B3B3] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6B00]/60 hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                    >
                      <Icon className="text-base" />
                    </a>
                  ))}
              </div>

              <Link
                to="/blogs"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#FF8C42] transition-colors hover:text-[#FF6B00]"
              >
                Start Exploring
                <FiArrowUpRight className="text-base" />
              </Link>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 flex flex-col gap-4 border-t border-[#303030] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-6 text-[#858585]">
              © {new Date().getFullYear()} GlobeGreeks. All rights reserved.
            </p>

            <p className="inline-flex items-center gap-1.5 text-xs text-[#858585]">
              Made for curious minds
              <FiHeart className="text-[#FF6B00]" />
            </p>
          </div>
        </div>
      </footer>

      <AdContainer />
    </>
  );
};

export default Footer;
