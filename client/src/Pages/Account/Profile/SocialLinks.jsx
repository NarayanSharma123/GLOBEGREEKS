import React from "react";
import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaTiktok,
  FaGithub,
  FaYoutube,
  FaLinkedin,
  FaSnapchatGhost,
  FaGlobe,
  FaDiscord,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiShare2, FiExternalLink } from "react-icons/fi";

const SocialLinks = ({ user }) => {
  const getSocialIcon = (title) => {
    const name = title.toLowerCase();

    if (name === "instagram") {
      return FaInstagram;
    } else if (name === "facebook") {
      return FaFacebook;
    } else if (name === "whatsapp") {
      return FaWhatsapp;
    } else if (name === "tiktok") {
      return FaTiktok;
    } else if (name === "github") {
      return FaGithub;
    } else if (name === "twitter" || name === "twitter / x" || name === "x") {
      return FaXTwitter;
    } else if (name === "youtube") {
      return FaYoutube;
    } else if (name === "linkedin") {
      return FaLinkedin;
    } else if (name === "snapchat") {
      return FaSnapchatGhost;
    } else if (name === "discord") {
      return FaDiscord;
    } else {
      return FaGlobe;
    }
  };

  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-[#252B33] bg-[#0B0F14] p-5 sm:p-6">
      {/* Subtle orange glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#FF6B00]/5 blur-[80px]" />

      <div className="relative">
        {/* Heading */}
        <div className="mb-5 flex items-center gap-2.5 border-b border-[#252B33] pb-4">
          <FiShare2 className="text-xl text-[#FF8C42]" />

          <div>
            <h2 className="text-lg font-bold text-[#F5F5F5]">Social Links</h2>

            <p className="mt-1 text-sm text-[#858585]">
              Find me across the web.
            </p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col gap-4">
          {user?.socialLinks?.length > 0 ? (
            user.socialLinks.map((item, index) => {
              const Icon = getSocialIcon(item.title);

              return (
                <a
                  key={`${item.title}-${index}`}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${item.title}`}
                  className="group flex min-w-0 items-center justify-between gap-3 transition-colors duration-200"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon className="shrink-0 text-lg text-[#FF8C42] transition-colors duration-200 group-hover:text-[#FF6B00]" />

                    <span className="text-sm font-medium text-[#B3B3B3] capitalize transition-colors duration-200 group-hover:text-[#F5F5F5]">
                      {item.title}
                    </span>
                  </div>

                  <FiExternalLink className="shrink-0 text-base text-[#858585] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF8C42]" />
                </a>
              );
            })
          ) : (
            <p className="text-sm text-gray-500">No social links added yet.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default SocialLinks;
