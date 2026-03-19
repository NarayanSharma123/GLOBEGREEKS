import React, { useEffect, useRef, useState } from "react";
import api from "../../utils/api";
import { Link } from "react-router-dom";
import LoginImg from "../../assets/Login.jpeg";
// import Audio from "../../assets/Audio/song.mp3";

import { FiEye, FiEyeOff } from "react-icons/fi";
import { toast } from "react-toastify";
import Loading3 from "../Loader/Loading3";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);

  const audioRef = useRef(null);

  useEffect(() => {
    let audio = audioRef.current;
    audio = new Audio("/Audio/login.mp3");
    audio.loop = false;

    const startAudio = () => {
      audio.play().catch((error) => {
        toast.error(
          "Background audio could not play. Please interact with the page.",
        );
      });
      document.removeEventListener("click", startAudio);
    };
    document.addEventListener("click", startAudio);

    return () => {
      audio.pause();
      audio.currentTime = 0;
      document.removeEventListener("click", startAudio);
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);

    try {
      // ------------ FRONTEND VAILIDATION ------------
      if (!email || !password) {
        return toast.error("All fields are required");
      }
      if (!emailRegex.test(email)) {
        return toast.error("Invalid Email");
      }
      if (!passwordRegex.test(password)) {
        return toast.error(
          "Password must be at least 8 characters long and include 1 uppercase letter, 1 lowercase letter, and 1 number.",
        );
      }

      const res = await api.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/login`,
        {
          email,
          password,
        },
      );

      localStorage.setItem("jwt", res.data.token);
      setUsers(res.data.user);
      toast.success(`Welcome back, ${res?.data?.user?.fullname || "User"}!`);
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (error) {
      if (error?.response?.data?.message === "User does not exists") {
        toast.error("Email not Registered, First Signup");
      }
      toast.error("Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex pb-20 items-center justify-center pt-30 bg-gray-100 px-4 dark:bg-slate-950">
      <div className="max-w-4xl w-full bg-white shadow-xl rounded-3xl grid lg:grid-cols-2 overflow-hidden dark:bg-slate-800">
        <div className="py-12 px-8 flex flex-col justify-center animate__animated animate__fadeInLeft">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 dark:text-gray-100">
            Welcome Back
          </h2>

          <p className="text-gray-600 mb-6 dark:text-gray-300">
            Login to continue exploring and sharing blogs on GlobeGreeks.
          </p>

          <form className="space-y-5" onSubmit={handleLogin}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="w-full flex flex-col gap-5">
              {" "}
              <input
                type={show ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="text-sm sm:text-lg transform -translate-y-1/2 text-indigo-400 cursor-pointer dark:text-indigo-300 ml-3"
                onClick={() => setShow(!show)}
              >
                {!show ? "Show Password" : "Hide Password"}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? <Loading3 /> : "Login Now"}
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6 dark:text-gray-400">
            Don’t have an account?{" "}
            <Link
              to="/user/signup"
              className="text-purple-600 font-semibold hover:underline dark:text-purple-400"
            >
              Create Account
            </Link>
          </p>
        </div>

        <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-600 p-10 animate__animated animate__fadeInRight">
          <img
            src={LoginImg}
            alt="Blog Login Illustration"
            className="object-contain w-full max-w-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
