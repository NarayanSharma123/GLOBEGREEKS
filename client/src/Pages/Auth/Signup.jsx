import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiCheckCircle,
  FiPenTool,
  FiMessageCircle,
  FiUsers,
  FiGlobe,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";
import api from "../../utils/api";

import { toast } from "react-toastify";
import BtnLoader from "../Loader/BtnLoader";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const Signup = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [website, setWebsite] = useState("");
  const [socialLinks, setSocialLinks] = useState([]);

  const [show, setShow] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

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
          bio,
          username,
          state,
          country,
          website,
          socialLinks,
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
      if (
        error?.response?.data?.message ===
        "This username is already taken. Please choose another username."
      ) {
        toast.error(
          "This username is already taken. Please choose another username.",
        );
      }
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
    <div className="flex min-h-screen items-center justify-center bg-[#121212] px-3 py-4 sm:px-5">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#303030] bg-[#181818] shadow-2xl lg:grid-cols-[1.08fr_0.92fr]">
        {/* Signup Form */}
        <div className="flex flex-col px-4 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-5 animate__animated animate__fadeInLeft">
          {/* Brand */}
          <Link to="/" className="mb-3 inline-flex w-fit items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-lg text-[#FF6B00]">
              <FiBookOpen />
            </span>

            <span className="text-lg font-extrabold tracking-tight text-[#F5F5F5]">
              GLOBE<span className="text-[#FF6B00]">GREEKS</span>
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-4">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF8C42]">
              Join Our Community
            </p>

            <h1 className="mb-1 text-2xl font-bold tracking-tight text-[#F5F5F5]">
              Create your account<span className="text-[#FF6B00]">.</span>
            </h1>

            <p className="text-xs leading-5 text-[#B3B3B3]">
              Share your stories, explore fresh perspectives, and connect with
              readers.
            </p>
          </div>

          <form className="space-y-3" onSubmit={handleSignup}>
            {/* Required Fields */}
            <div className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullname"
                  className="mb-1 block text-xs font-medium text-[#E5E5E5]"
                >
                  Full Name *
                </label>

                <input
                  id="fullname"
                  type="text"
                  name="fullname"
                  placeholder="Enter full name"
                  autoComplete="name"
                  value={fullname}
                  required
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full rounded-md border border-[#303030] bg-[#1E1E1E] px-3 py-2 text-xs text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/20"
                />
              </div>

              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="mb-1 block text-xs font-medium text-[#E5E5E5]"
                >
                  Username *
                </label>

                <input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Choose username"
                  autoComplete="username"
                  value={username}
                  required
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-md border border-[#303030] bg-[#1E1E1E] px-3 py-2 text-xs text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/20"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-xs font-medium text-[#E5E5E5]"
                >
                  Email Address *
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  autoComplete="email"
                  value={email}
                  required
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                  className="w-full rounded-md border border-[#303030] bg-[#1E1E1E] px-3 py-2 text-xs text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/20"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1 block text-xs font-medium text-[#E5E5E5]"
                >
                  Password *
                </label>

                <div className="flex items-center rounded-md border border-[#303030] bg-[#1E1E1E] px-3 transition focus-within:border-[#FF6B00] focus-within:ring-1 focus-within:ring-[#FF6B00]/20">
                  <input
                    id="password"
                    type={show ? "text" : "password"}
                    name="password"
                    placeholder="Create password"
                    autoComplete="new-password"
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent py-2 text-xs text-[#F5F5F5] outline-none placeholder:text-[#777777]"
                  />

                  <button
                    type="button"
                    aria-label={show ? "Hide password" : "Show password"}
                    onClick={() => setShow(!show)}
                    className="ml-2 shrink-0 text-sm text-[#858585] transition hover:text-[#FF8C42]"
                  >
                    {show ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
            </div>

            {/* Profile Information */}
            <div className="border-t border-[#303030] pt-2.5">
              <h2 className="text-sm font-bold text-[#F5F5F5]">
                Profile Information
                <span className="ml-1.5 text-[10px] font-normal text-[#858585]">
                  Optional
                </span>
              </h2>
            </div>

            {/* Bio */}
            <div>
              <label
                htmlFor="bio"
                className="mb-1 block text-xs font-medium text-[#E5E5E5]"
              >
                Bio
              </label>

              <textarea
                id="bio"
                name="bio"
                rows={2}
                maxLength={500}
                placeholder="Tell readers about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full resize-y rounded-md border border-[#303030] bg-[#1E1E1E] px-3 py-2 text-xs text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/20"
              />

              <p className="mt-0.5 text-right text-[10px] text-[#858585]">
                {bio.length}/500
              </p>
            </div>

            {/* Country and State */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="country"
                  className="mb-1 block text-xs font-medium text-[#E5E5E5]"
                >
                  Country
                </label>

                <input
                  id="country"
                  type="text"
                  name="country"
                  autoComplete="country-name"
                  placeholder="e.g. India"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-md border border-[#303030] bg-[#1E1E1E] px-3 py-2 text-xs text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="mb-1 block text-xs font-medium text-[#E5E5E5]"
                >
                  State
                </label>

                <input
                  id="state"
                  type="text"
                  name="state"
                  autoComplete="address-level1"
                  placeholder="e.g. Rajasthan"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full rounded-md border border-[#303030] bg-[#1E1E1E] px-3 py-2 text-xs text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/20"
                />
              </div>
            </div>

            {/* Website */}
            <div>
              <label
                htmlFor="website"
                className="mb-1 block text-xs font-medium text-[#E5E5E5]"
              >
                Website
              </label>

              <input
                id="website"
                type="url"
                name="website"
                placeholder="https://yourwebsite.com"
                autoComplete="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full rounded-md border border-[#303030] bg-[#1E1E1E] px-3 py-2 text-xs text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/20"
              />
            </div>

            {/* Social Links */}
            <div className="border-t border-[#303030] pt-2.5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-[#F5F5F5]">
                    Social Links
                  </h2>

                  <p className="text-[10px] text-[#858585]">
                    Add your social profiles if you want.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSocialLinks((prev) => [...prev, { title: "", link: "" }])
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-2.5 py-1.5 text-xs font-semibold text-[#FF8C42] transition hover:bg-[#FF6B00]/20"
                >
                  <FiPlus />
                  Add Link
                </button>
              </div>

              {socialLinks.map((item, index) => (
                <div
                  key={index}
                  className="mb-2 grid grid-cols-1 gap-2 rounded-md border border-[#303030] bg-[#1E1E1E] p-2 sm:grid-cols-[1fr_1.5fr_auto] sm:items-end"
                >
                  <div>
                    <label
                      htmlFor={`social-title-${index}`}
                      className="mb-1 block text-[10px] font-medium text-[#B3B3B3]"
                    >
                      Platform
                    </label>

                    <input
                      id={`social-title-${index}`}
                      type="text"
                      placeholder="Instagram"
                      value={item.title}
                      onChange={(e) =>
                        setSocialLinks((prev) =>
                          prev.map((social, i) =>
                            i === index
                              ? { ...social, title: e.target.value }
                              : social,
                          ),
                        )
                      }
                      className="w-full rounded-md border border-[#303030] bg-[#181818] px-2.5 py-2 text-xs text-[#F5F5F5] outline-none placeholder:text-[#777777] focus:border-[#FF6B00]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`social-link-${index}`}
                      className="mb-1 block text-[10px] font-medium text-[#B3B3B3]"
                    >
                      Profile URL
                    </label>

                    <input
                      id={`social-link-${index}`}
                      type="url"
                      placeholder="https://..."
                      value={item.link}
                      onChange={(e) =>
                        setSocialLinks((prev) =>
                          prev.map((social, i) =>
                            i === index
                              ? { ...social, link: e.target.value }
                              : social,
                          ),
                        )
                      }
                      className="w-full rounded-md border border-[#303030] bg-[#181818] px-2.5 py-2 text-xs text-[#F5F5F5] outline-none placeholder:text-[#777777] focus:border-[#FF6B00]"
                    />
                  </div>

                  <button
                    type="button"
                    aria-label={`Remove social link ${index + 1}`}
                    onClick={() =>
                      setSocialLinks((prev) =>
                        prev.filter((_, i) => i !== index),
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-sm text-[#999999] transition hover:bg-red-500/10 hover:text-red-400"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>

            {/* Create Account */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-2.5 text-sm font-bold text-[#171717] transition duration-200 hover:bg-[#FF8C42] focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:ring-offset-2 focus:ring-offset-[#181818] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <BtnLoader />
              ) : (
                <>
                  Create Account
                  <FiArrowRight className="text-base transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-3 text-center text-xs text-[#B3B3B3]">
            Already have an account?{" "}
            <Link
              to="/user/login"
              className="font-bold text-[#FF8C42] transition hover:text-[#FF6B00] hover:underline"
            >
              Login
            </Link>
          </p>

          {/* Terms */}
          <p className="mt-2 text-center text-[10px] leading-4 text-[#777777]">
            By creating an account, you agree to our{" "}
            <Link
              to="/terms-conditions"
              className="text-[#B3B3B3] hover:text-[#FF8C42]"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy-policy"
              className="text-[#B3B3B3] hover:text-[#FF8C42]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        {/* Brand Panel */}
        <div className="relative hidden flex-col overflow-hidden border-l border-[#303030] bg-[#151515] px-6 py-6 lg:flex xl:px-8 animate__animated animate__fadeInRight">
          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#FF6B00]/10" />
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#FF6B00]/15" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#FF6B00]/[0.05] blur-3xl" />

          {/* Intro */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B00]/20 bg-[#FF6B00]/10 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-[#FF8C42]">
              <FiCheckCircle />
              YOUR STORY STARTS HERE
            </span>

            <h2 className="mt-4 max-w-sm text-3xl font-extrabold leading-tight text-[#F5F5F5] xl:text-4xl">
              Your ideas deserve to{" "}
              <span className="text-[#FF6B00]">be heard.</span>
            </h2>

            <p className="mt-2.5 max-w-sm text-xs leading-5 text-[#B3B3B3]">
              Join GLOBEGREEKS to share what matters to you, discover new ideas,
              and connect through stories.
            </p>
          </div>

          {/* Features */}
          <div className="relative z-10 mt-7 space-y-2.5">
            <div className="flex items-center gap-3 rounded-lg border border-[#303030] bg-[#1E1E1E]/90 p-3 transition hover:border-[#FF6B00]/40">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-base text-[#FF8C42]">
                <FiPenTool />
              </span>

              <div>
                <h3 className="text-xs font-semibold text-[#F5F5F5]">
                  Publish Your Stories
                </h3>

                <p className="mt-0.5 text-[10px] leading-4 text-[#999999]">
                  Express your thoughts and share your experiences.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-[#303030] bg-[#1E1E1E]/90 p-3 transition hover:border-[#FF6B00]/40">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-base text-[#FF8C42]">
                <FiMessageCircle />
              </span>

              <div>
                <h3 className="text-xs font-semibold text-[#F5F5F5]">
                  Engage with Stories
                </h3>

                <p className="mt-0.5 text-[10px] leading-4 text-[#999999]">
                  Like posts and join discussions through comments.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-[#303030] bg-[#1E1E1E]/90 p-3 transition hover:border-[#FF6B00]/40">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-base text-[#FF8C42]">
                <FiUsers />
              </span>

              <div>
                <h3 className="text-xs font-semibold text-[#F5F5F5]">
                  Discover New Perspectives
                </h3>

                <p className="mt-0.5 text-[10px] leading-4 text-[#999999]">
                  Explore ideas and stories from different people.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="relative z-10 mt-6 border-t border-[#303030] pt-3">
            <p className="text-xs font-medium text-[#B3B3B3]">
              Read. Write. Share.
              <span className="ml-1.5 text-[#FF6B00]">That's GLOBEGREEKS.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
