import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../utils/api";
import SignupImg from "../../assets/Signup.jpeg";

import { FiEye, FiEyeOff } from "react-icons/fi";
import { toast } from "react-toastify";
import Loading3 from "../Loader/Loading3";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const Signup = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  const audioRef = useRef(null);

  useEffect(() => {
    let audio = audioRef.current;
    audio = new Audio("/Audio/signup.mp3");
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

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);
    try {
      // ------------ FRONTEND VAILIDATION ------------
      if (!fullname || !email || !password) {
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
        `${import.meta.env.VITE_BACKEND_URL}/api/users/signup`,
        {
          fullname,
          email,
          password,
        },
      );

      localStorage.setItem("jwt", res.data.token);

      setUsers(res.data.newUser);
      toast.success(
        `${res?.data?.newUser?.fullname || "User"} created successfully`,
      );
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (error) {
      if (error?.response?.data?.message === "User already exists") {
        toast.error("User already exists, try another email");
      }
      toast.error(
        `Oops! We couldn't create an account for ${res?.data?.newUser?.fullname || "this user"}. Try again.`,
      );
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 flex pt-33 items-center justify-center bg-gray-100 px-4 dark:bg-slate-950">
      <div className="max-w-4xl w-full bg-white shadow-xl rounded-3xl grid lg:grid-cols-2 gap-8 overflow-hidden dark:bg-slate-800">
        <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-500 flex items-center justify-center p-6 overflow-hidden animate__animated animate__fadeInLeft">
          <img
            src={SignupImg}
            alt="Blog Signup Illustration"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="py-12 px-8 animate__animated animate__fadeInRight">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 dark:text-gray-100">
            Join GlobeGreeks
          </h2>

          <p className="text-gray-600 mb-6 dark:text-gray-300">
            Create your account to start posting and reading amazing blogs.
          </p>

          <form className="space-y-5" onSubmit={handleSignup}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
              onChange={(e) => setFullname(e.target.value)}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="w-full flex flex-col gap-5">
              {" "}
              <input
                type={show ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
                onChange={(e) => setPassword(e.target.value)}
                required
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
              {isSubmitting ? <Loading3 /> : "Create Account"}
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              to="/user/login"
              className="text-indigo-600 font-semibold hover:underline dark:text-indigo-400"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
