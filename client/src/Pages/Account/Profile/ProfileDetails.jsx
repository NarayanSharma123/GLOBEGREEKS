import React from "react";
import { FaLink, FaRegCalendar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEdit } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const ProfileDetails = ({ user }) => {
  const navigate = useNavigate();
  return (
    <section className="relative isolate w-full overflow-hidden rounded-2xl border border-[#202833] bg-[#070B10] p-5 shadow-[0_0_35px_rgba(0,0,0,0.25)] sm:p-7 lg:p-8">
      {/* Background Lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[8%] top-[-35%] h-64 w-64 rounded-full bg-[#FF6B00]/10 blur-[100px]" />

        <div className="absolute bottom-[-70%] right-[15%] h-64 w-[420px] rotate-[-25deg] bg-gradient-to-r from-transparent via-[#FF6B00]/15 to-transparent blur-2xl" />

        <div className="absolute bottom-0 right-[18%] h-px w-1/3 bg-gradient-to-r from-transparent via-[#FF6B00]/40 to-transparent" />
      </div>

      {/* Top Orange Accent */}
      <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-[#FF6B00]/70 via-[#FF6B00]/20 to-transparent" />

      <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
        {/* Profile Information */}
        <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          {/* Initials Logo */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-full border-[3px] border-[#FF6B00] uppercase bg-[#080C11] text-3xl font-bold tracking-wide text-[#FF6B00] shadow-[0_0_18px_rgba(255,107,0,0.25),inset_0_0_18px_rgba(255,107,0,0.04)] sm:h-28 sm:w-28 sm:text-4xl lg:h-36 lg:w-36 lg:text-5xl">
            {user?.fullname
              ?.trim()
              ?.split(/\s+/)
              ?.map((name) => name.charAt(0))
              ?.join("")}
          </div>

          {/* User Details */}
          <div className="min-w-0 flex-1">
            {/* Name */}
            <h1 className="break-words text-2xl font-bold tracking-tight capitalize text-[#F5F5F5] sm:text-3xl">
              {user?.fullname}
            </h1>

            {/* Username */}
            <p className="mt-1 text-sm text-[#858585]">@{user?.username}</p>

            {/* Author Badge */}
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#FF6B00]/70 bg-[#FF6B00]/5 px-3 py-1 text-xs font-semibold tracking-wide text-[#FF8C42] shadow-[0_0_10px_rgba(255,107,0,0.05)]">
              <FaLink className="text-[11px]" />
              Blog Author
            </div>

            {/* Location, Joined Date and Website */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-2 text-sm text-[#B3B3B3]">
                <FaLocationDot className="shrink-0 text-base text-[#FF8C42]" />
                <span>{user?.country}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#B3B3B3]">
                <FaRegCalendar className="shrink-0 text-base text-[#FF8C42]" />
                <span>
                  Joined{" "}
                  {user?.createdAt
                    ? (() => {
                        const dateObj = new Date(user?.createdAt);
                        const day = dateObj.getDate();
                        const month = dateObj.toLocaleDateString("en-US", {
                          month: "short",
                        });
                        const year = dateObj.getFullYear();

                        return `${day}-${month}-${year}`;
                      })()
                    : ""}
                </span>
              </div>

              <a
                href={user?.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-start gap-2 text-sm text-[#B3B3B3] transition-colors duration-200 hover:text-[#FF8C42]"
              >
                <FaLink className="mt-0.5 shrink-0 text-base text-[#FF8C42]" />

                <span className="min-w-0 break-all">{user.website}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Add Blog Button */}
        <button
          type="button"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-[#FF6B00] bg-transparent px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF6B00]/10 hover:shadow-[0_0_18px_rgba(255,107,0,0.2)] focus:outline-none focus:ring-2 focus:ring-[#FF6B00] lg:self-start"
          onClick={() => navigate("/profile/edit")}
        >
          <MdEdit className="text-lg text-[#FF8C42]" />
          Edit Profile
        </button>
      </div>
    </section>
  );
};

export default ProfileDetails;
