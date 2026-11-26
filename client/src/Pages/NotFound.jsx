import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiHome, FiCompass } from "react-icons/fi";

const NotFound = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0F14] px-5 py-16 text-[#F5F5F5]">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#FF6B00]/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#FF6B00]/[0.05] blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Brand */}
        <Link
          to="/"
          className="mb-12 inline-flex items-center gap-2 text-lg font-extrabold tracking-tight"
        >
          <span className="text-[#F5F5F5]">GLOBE</span>
          <span className="text-[#FF6B00]">GREEKS</span>
        </Link>

        {/* 404 */}
        <div className="relative mb-5">
          <h1 className="select-none text-[clamp(110px,25vw,210px)] font-black leading-none tracking-[-0.09em] text-[#1E252E]">
            404
          </h1>

          <span className="absolute inset-0 flex items-center justify-center pt-2 text-2xl font-bold tracking-widest text-[#FF6B00] sm:text-3xl">
            OOPS!
          </span>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-lg">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
            Page Not Found
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#858585] sm:text-base">
            The page you're looking for doesn't exist, may have been moved, or
            the link might be incorrect.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#FF8C42] active:scale-[0.98] sm:w-auto"
          >
            <FiHome className="text-base" />
            Back to Home
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#303030] bg-[#141A22] px-6 py-3 text-sm font-semibold text-[#B3B3B3] transition hover:border-[#FF6B00] hover:text-[#FF8C42] sm:w-auto"
          >
            <FiArrowLeft className="text-base" />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-[#252B33] pt-6">
          <div className="flex items-center justify-center gap-2 text-xs text-[#666F7B]">
            <FiCompass className="text-[#FF6B00]" />
            <span>Looks like you've taken a wrong turn.</span>
          </div>

          <p className="mt-3 text-[11px] tracking-wide text-[#515963]">
            © {new Date().getFullYear()} GLOBEGREEKS. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
