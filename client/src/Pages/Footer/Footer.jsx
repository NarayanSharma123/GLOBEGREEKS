import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import AdContainer from "../Ads/AdContainer";

const Footer = () => {
  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  return (
    <>
      {" "}
      <footer className="bg-gray-900 dark:bg-black text-gray-300 pt-14 flex flex-col z-80 pb-6 ">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">GlobeGreeks</h2>
            <p className="text-sm leading-relaxed">
              A modern blogging platform where ideas, knowledge and creativity
              connect globally. Discover inspiring stories and insights daily.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-white transition">
                  Blogs
                </Link>
              </li>
              {isLoggedIn && (
                <li>
                  <Link to="/profile" className="hover:text-white transition">
                    Profile
                  </Link>
                </li>
              )}
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              {" "}
              <li className="hover:text-white transition cursor-pointer">
                <Link to={"/privacy-policy"}>Privacy Policy</Link>
              </li>{" "}
              <li className="hover:text-white transition cursor-pointer">
                <Link to={"/terms-conditions"}>Terms & Conditions</Link>
              </li>
              <li className="hover:text-white transition cursor-pointer">
                <Link to={"/help-center"}>Help Center</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
            <p className="text-sm mb-4">
              Stay connected with GlobeGreeks on social media.
            </p>

            <div className="flex gap-4 text-lg">
              {/* <a
                href="#"
                target="__blank"
                className="hover:text-white transition"
              >
                <FaFacebookF />
              </a> */}
              <a
                href="https://www.instagram.com/riseafterfailure01/"
                target="__blank"
                className="hover:text-white transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.youtube.com/@RiseAfterFailure-01"
                target="__blank"
                className="hover:text-white transition"
              >
                <FaYoutube />
              </a>
              {/* <a
                href="#"
                target="__blank"
                className="hover:text-white transition"
              >
                <FaTwitter />
              </a> */}
              <a
                href="https://www.linkedin.com/in/narayan-bhojak-b01b533a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="__blank"
                className="hover:text-white transition"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} GlobeGreeks. All rights reserved.
        </div>
      </footer>
      <AdContainer />
    </>
  );
};

export default Footer;
