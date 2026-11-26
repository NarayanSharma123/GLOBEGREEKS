import React from "react";
import { FaLink, FaRegCalendar, FaUser } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const AboutAccount = ({ user }) => {
  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-[#252B33] bg-[#0B0F14] p-5 sm:p-6">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#FF6B00]/5 blur-[80px]" />

      <div className="relative">
        {/* Heading */}
        <div className="mb-4 flex items-center gap-2.5">
          <FaUser className="text-lg text-[#FF8C42]" />

          <h2 className="text-lg font-bold text-[#F5F5F5]">About Me</h2>
        </div>

        {/* Bio */}
        <p className="w-full min-w-0 max-w-full whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-7 text-[#B3B3B3]">
          {user?.bio}
        </p>

        {/* Account information */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#252B33] pt-4">
          {/* Location */}
          <div className="inline-flex items-center gap-2 text-sm text-[#B3B3B3]">
            <FaLocationDot className="shrink-0 text-[#FF8C42]" />
            <span>
              {user?.state}, {user?.country}
            </span>
          </div>

          {/* Joined date */}
          <div className="inline-flex items-center gap-2 text-sm text-[#B3B3B3]">
            <FaRegCalendar className="shrink-0 text-[#FF8C42]" />
            <span>
              Joined{" "}
              {user?.createdAt
                ? (() => {
                    const dateObj = new Date(user?.createdAt);
                    const day = dateObj.getDate();
                    const month = dateObj?.toLocaleDateString("en-US", {
                      month: "short",
                    });
                    const year = dateObj.getFullYear();

                    return `${day}-${month}-${year}`;
                  })()
                : ""}
            </span>
          </div>

          {/* Website */}
          {user?.website && (
            <>
              {" "}
              <a
                href={user?.website}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 break-all inline-flex items-center gap-2 text-sm text-[#FF8C42] transition-colors hover:text-[#FF6B00]"
              >
                <FaLink className="shrink-0" />
                <span>{user?.website}</span>
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutAccount;
