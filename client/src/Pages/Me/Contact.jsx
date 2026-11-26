import React from "react";
import { FiArrowUpRight, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import AdContainer from "../Ads/AdContainer";

const Contact = () => {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/NarayanSharma123",
      icon: FaGithub,
      description: "Explore my projects and code",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/narayan-bhojak-b01b533a4",
      icon: FaLinkedinIn,
      description: "Connect professionally",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/riseafterfailure01/",
      icon: FaInstagram,
      description: "Connect with me",
    },
  ];

  return (
    <section className="min-h-screen bg-[#121212] px-4 py-12 text-[#F5F5F5] sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#FF8C42]">
            Get In Touch
          </p>

          <h1 className="break-words text-3xl font-extrabold tracking-tight text-[#F5F5F5] sm:text-4xl md:text-5xl">
            Let’s Work <span className="text-[#FF6B00]">Together</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#B3B3B3] sm:text-base">
            Whether you have a project in mind, want to collaborate, or just
            want to connect, feel free to reach out. I’m always open to
            discussing new ideas.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-10">
          {/* Contact Information */}
          <div className="space-y-5">
            {/* Email */}
            <div className="rounded-2xl border border-[#303030] bg-[#181818] p-5 transition-colors duration-200 hover:border-[#FF6B00]/50 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-xl text-[#FF8C42]">
                  <FiMail />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#858585]">
                    Email
                  </h2>

                  <a
                    href="mailto:narayansharma2201@gmail.com"
                    className="break-all text-base font-semibold text-[#F5F5F5] transition-colors hover:text-[#FF8C42] sm:text-lg"
                  >
                    narayansharma2201@gmail.com
                  </a>

                  <p className="mt-2 text-sm text-[#858585]">
                    Send me a message anytime.
                  </p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="rounded-2xl border border-[#303030] bg-[#181818] p-5 transition-colors duration-200 hover:border-[#FF6B00]/50 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-xl text-[#FF8C42]">
                  <FiMapPin />
                </div>

                <div className="min-w-0">
                  <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#858585]">
                    Location
                  </h2>

                  <p className="text-lg font-semibold text-[#F5F5F5]">
                    Rajasthan, India
                  </p>

                  <p className="mt-2 text-sm text-[#858585]">
                    Open to remote opportunities.
                  </p>
                </div>
              </div>
            </div>

            {/* Availability */}
            <div className="rounded-2xl border border-[#303030] bg-[#181818] p-5 transition-colors duration-200 hover:border-[#FF6B00]/50 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-xl text-[#FF8C42]">
                  <FiClock />
                </div>

                <div className="min-w-0">
                  <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#858585]">
                    Availability
                  </h2>

                  <p className="text-base font-semibold leading-relaxed text-[#FF8C42] sm:text-lg">
                    Open for Freelance & Remote Projects
                  </p>

                  <p className="mt-2 text-sm text-[#858585]">
                    Let’s discuss your next idea.
                  </p>
                </div>
              </div>
            </div>

            {/* Advertisement */}
            <div className="overflow-hidden rounded-2xl">
              <AdContainer />
            </div>
          </div>

          {/* Social Panel */}
          <div className="rounded-2xl border border-[#303030] bg-[#181818] p-5 sm:p-8">
            <div className="mb-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
                Find Me Online
              </p>

              <h2 className="text-2xl font-bold text-[#F5F5F5]">
                Connect Online
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#858585]">
                Explore my work or connect with me through these platforms.
              </p>
            </div>

            <div className="space-y-3">
              {socialLinks
                .filter(({ url }) => url?.trim())
                .map(({ name, url, icon: Icon, description }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${name} profile`}
                    className="group flex min-w-0 items-center justify-between gap-4 rounded-xl border border-[#303030] bg-[#1E1E1E] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6B00]/50 hover:bg-[#252525] sm:p-5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#303030] bg-[#181818] text-lg text-[#B3B3B3] transition-colors group-hover:border-[#FF6B00]/30 group-hover:text-[#FF8C42]">
                        <Icon />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold text-[#F5F5F5]">{name}</h3>

                        <p className="mt-1 break-words text-xs leading-5 text-[#858585]">
                          {description}
                        </p>
                      </div>
                    </div>

                    <FiArrowUpRight className="shrink-0 text-lg text-[#858585] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF8C42]" />
                  </a>
                ))}
            </div>

            <div className="mt-7 border-t border-[#303030] pt-6">
              <p className="text-sm leading-6 text-[#858585]">
                Have an idea or opportunity to discuss? Feel free to reach out
                by email. I look forward to hearing from you.
              </p>

              <a
                href="mailto:narayansharma2201@gmail.com"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-3 text-sm font-bold text-[#121212] transition-colors duration-200 hover:bg-[#E85D04]"
              >
                Get In Touch
                <FiArrowUpRight className="text-base" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
