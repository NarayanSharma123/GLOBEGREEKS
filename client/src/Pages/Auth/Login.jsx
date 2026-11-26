import React, { useState } from "react";
import api from "../../utils/api";
import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiPenTool,
  FiMessageCircle,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";

import { toast } from "react-toastify";
import BtnLoader from "../Loader/BtnLoader";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState([]);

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
    <div className="min-h-screen flex items-center justify-center bg-[#121212] px-4 py-10 sm:px-6">
      <div className="w-full max-w-6xl overflow-hidden rounded-3xl border border-[#303030] bg-[#181818] shadow-2xl lg:grid lg:grid-cols-2">
        {/* Login Form */}
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
          {/* Brand */}
          <Link to="/" className="mb-10 inline-flex w-fit items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B00]/10 text-2xl text-[#FF6B00]">
              <FiBookOpen />
            </span>

            <span className="text-2xl font-extrabold tracking-tight text-[#F5F5F5]">
              GLOBE<span className="text-[#FF6B00]">GREEKS</span>
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF8C42]">
              Welcome Back
            </p>

            <h1 className="mb-3 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Login to your account<span className="text-[#FF6B00]">.</span>
            </h1>

            <p className="max-w-md text-sm leading-6 text-[#B3B3B3] sm:text-base">
              Continue exploring inspiring blogs, discovering new ideas, and
              sharing your stories with the world.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#E5E5E5]"
              >
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#303030] bg-[#1E1E1E] px-4 transition focus-within:border-[#FF6B00] focus-within:ring-2 focus-within:ring-[#FF6B00]/20">
                <FiMail className="shrink-0 text-lg text-[#858585]" />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#F5F5F5] outline-none placeholder:text-[#777777]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#E5E5E5]"
              >
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#303030] bg-[#1E1E1E] px-4 transition focus-within:border-[#FF6B00] focus-within:ring-2 focus-within:ring-[#FF6B00]/20">
                <FiLock className="shrink-0 text-lg text-[#858585]" />

                <input
                  id="password"
                  type={show ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#F5F5F5] outline-none placeholder:text-[#777777]"
                />

                <button
                  type="button"
                  aria-label={show ? "Hide password" : "Show password"}
                  onClick={() => setShow(!show)}
                  className="shrink-0 text-lg text-[#858585] transition hover:text-[#FF8C42]"
                >
                  {show ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex w-full mt-5 items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3.5 font-bold text-[#171717] transition duration-200 hover:bg-[#FF8C42] focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:ring-offset-2 focus:ring-offset-[#181818] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <BtnLoader />
              ) : (
                <>
                  Login to GLOBEGREEKS
                  <FiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#303030]" />
            <span className="text-xs text-[#858585]">
              YOUR NEXT STORY STARTS HERE
            </span>
            <div className="h-px flex-1 bg-[#303030]" />
          </div>

          {/* Signup */}
          <p className="text-center text-sm text-[#B3B3B3]">
            Don't have an account?{" "}
            <Link
              to="/user/signup"
              className="font-bold text-[#FF8C42] transition hover:text-[#FF6B00] hover:underline"
            >
              Create Account
            </Link>
          </p>

          <p className="mt-8 text-center text-xs text-[#777777]">
            By continuing, you agree to our{" "}
            <Link to="/terms" className="text-[#B3B3B3] hover:text-[#FF8C42]">
              Terms
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-[#B3B3B3] hover:text-[#FF8C42]">
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        {/* Brand Panel — no external image */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-l border-[#303030] bg-[#151515] p-10 lg:flex xl:p-14">
          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#FF6B00]/10" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#FF6B00]/15" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#FF6B00]/[0.06] blur-3xl" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/20 bg-[#FF6B00]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#FF8C42]">
              <FiCheckCircle />A COMMUNITY OF IDEAS
            </span>

            <h2 className="mt-8 max-w-md text-4xl font-extrabold leading-tight text-[#F5F5F5] xl:text-5xl">
              Every great idea begins with a{" "}
              <span className="text-[#FF6B00]">story.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-7 text-[#B3B3B3]">
              Read different perspectives, express your thoughts, and discover
              people who see the world differently.
            </p>
          </div>

          {/* Feature cards */}
          <div className="relative z-10 my-12 space-y-4">
            <div className="flex items-center gap-4 rounded-2xl border border-[#303030] bg-[#1E1E1E]/90 p-5 transition hover:border-[#FF6B00]/40">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/10 text-xl text-[#FF8C42]">
                <FiPenTool />
              </span>

              <div>
                <h3 className="font-semibold text-[#F5F5F5]">
                  Share Your Perspective
                </h3>
                <p className="mt-1 text-sm text-[#999999]">
                  Turn your thoughts into stories worth reading.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#303030] bg-[#1E1E1E]/90 p-5 transition hover:border-[#FF6B00]/40">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/10 text-xl text-[#FF8C42]">
                <FiMessageCircle />
              </span>

              <div>
                <h3 className="font-semibold text-[#F5F5F5]">
                  Join the Conversation
                </h3>
                <p className="mt-1 text-sm text-[#999999]">
                  Discover stories and exchange ideas through comments.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#303030] bg-[#1E1E1E]/90 p-5 transition hover:border-[#FF6B00]/40">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/10 text-xl text-[#FF8C42]">
                <FiUsers />
              </span>

              <div>
                <h3 className="font-semibold text-[#F5F5F5]">
                  Discover New Voices
                </h3>
                <p className="mt-1 text-sm text-[#999999]">
                  Find fresh perspectives from a growing community.
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-[#303030] pt-6">
            <p className="text-sm font-medium text-[#B3B3B3]">
              Read. Write. Share.
              <span className="ml-2 text-[#FF6B00]">That's GLOBEGREEKS.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
