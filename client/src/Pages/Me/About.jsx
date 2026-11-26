import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiGlobe,
  FiBookOpen,
  FiTrendingUp,
  FiTarget,
  FiCheckCircle,
  FiUsers,
} from "react-icons/fi";
import AdContainer from "../Ads/AdContainer";

const About = () => {
  const topics = [
    {
      icon: FiTrendingUp,
      title: "Technology",
      description:
        "Latest tech trends, tutorials, and insights that help you stay updated in the digital world.",
    },
    {
      icon: FiBookOpen,
      title: "Knowledge",
      description:
        "Informative articles designed to simplify complex topics into easy-to-understand content.",
    },
    {
      icon: FiGlobe,
      title: "Global Insights",
      description:
        "Perspectives, trends, and ideas from around the world that broaden your thinking.",
    },
  ];

  const benefits = [
    {
      title: "Authentic Content",
      description: "Well-researched and thoughtfully written articles.",
    },
    {
      title: "Reader-Focused",
      description: "Content designed with clarity and simplicity in mind.",
    },
    {
      title: "Consistent Updates",
      description: "Regular posts to keep you informed and ahead.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#121212] text-[#F5F5F5]">
      {/* Hero Section */}
      <section className="relative border-b border-[#303030]">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#FF6B00]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 sm:py-24 md:py-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/25 bg-[#FF6B00]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#FF8C42]">
            <FiGlobe className="text-base" />
            ABOUT OUR PLATFORM
          </div>

          <h1 className="break-words text-4xl font-extrabold tracking-tight text-[#F5F5F5] sm:text-5xl md:text-6xl">
            About <span className="text-[#FF6B00]">GlobeGreeks</span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-sm leading-7 text-[#B3B3B3] sm:text-base sm:leading-8 md:text-lg">
            GLOBEGREEKS is a modern blogging platform dedicated to sharing
            insightful, practical, and engaging content across technology,
            trends, knowledge, and global perspectives.
          </p>

          <Link
            to="/blogs"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E85D04] hover:shadow-lg hover:shadow-[#FF6B00]/15"
          >
            Explore Blogs
            <FiArrowUpRight className="text-lg" />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
            Where It Begins
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Our Story
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-[#B3B3B3] sm:text-base">
            GLOBEGREEKS was created with a simple mission — to make knowledge
            accessible, easy to understand, and valuable for everyone. In a
            world full of information, we focus on delivering clarity,
            authenticity, and meaningful insights.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <AdContainer />
      </div>

      {/* What We Cover */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
              Discover More
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              What We Cover
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#858585] sm:text-base">
              Explore ideas, learn something new, and discover perspectives
              across different subjects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {topics.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-2xl border border-[#303030] bg-[#181818] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/50 hover:bg-[#1E1E1E] sm:p-7"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-xl text-[#FF8C42] transition-colors duration-300 group-hover:bg-[#FF6B00]/15">
                  <Icon />
                </div>

                <h3 className="mb-3 text-xl font-bold text-[#F5F5F5] transition-colors group-hover:text-[#FF8C42]">
                  {title}
                </h3>

                <p className="text-sm leading-7 text-[#858585]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="border-y border-[#303030] bg-[#181818] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FF6B00]/25 bg-[#FF6B00]/10 text-2xl text-[#FF8C42]">
            <FiTarget />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
            Our Purpose
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Our Mission
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-[#B3B3B3] sm:text-base">
            Our mission is to provide reliable, engaging, and valuable content
            that empowers readers to learn, grow, and stay informed. We believe
            that knowledge should inspire action and curiosity.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF8C42]">
              The GlobeGreeks Experience
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              Why GlobeGreeks?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-[#303030] bg-[#181818] p-6 transition-colors duration-200 hover:border-[#FF6B00]/40 sm:p-7"
              >
                <FiCheckCircle className="mb-5 text-2xl text-[#FF8C42]" />

                <h3 className="mb-3 text-lg font-bold text-[#F5F5F5]">
                  {benefit.title}
                </h3>

                <p className="text-sm leading-7 text-[#858585]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="px-5 pb-20 pt-4 sm:px-8 sm:pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#FF6B00]/20 bg-[#181818] px-6 py-12 text-center sm:px-10 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#FF6B00]/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B00]/10 text-2xl text-[#FF8C42]">
              <FiUsers />
            </div>

            <h2 className="text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
              Be Part of the Community
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#B3B3B3] sm:text-base">
              Thank you for being a part of the GLOBEGREEKS community. Keep
              exploring ideas, expanding your knowledge, and discovering new
              perspectives.
            </p>

            <Link
              to="/blogs"
              className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-5 py-3 text-sm font-semibold text-[#FF8C42] transition-all duration-200 hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white"
            >
              Start Exploring
              <FiArrowUpRight className="text-lg" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
