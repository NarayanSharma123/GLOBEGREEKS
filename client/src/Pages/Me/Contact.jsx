import React from "react";
import AdContainer from "../Ads/AdContainer";

const Contact = () => {
  return (
    <section className="bg-white dark:bg-[#0F172A] py-33 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
            Let’s Work Together
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Whether you have a project in mind, want to collaborate, or just
            want to connect — feel free to reach out. I’m always open to
            discussing new ideas.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Info Panel */}
          <div className="space-y-8">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Email
              </h3>
              <a
                href="mailto:narayansharma2201@gmail.com"
                className="text-2xl font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-600 transition"
              >
                narayansharma2201@gmail.com
              </a>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Location
              </h3>
              <p className="text-xl text-gray-800 dark:text-gray-300 font-medium">
                Rajasthan, India
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Availability
              </h3>
              <p className="text-xl font-semibold text-green-600 dark:text-green-400">
                Open for Freelance & Remote Projects
              </p>
            </div>

            <div>
              <AdContainer />
            </div>
          </div>

          {/* Right Social Panel */}
          <div className="bg-gray-50 dark:bg-[#1E293B] rounded-3xl p-10 border border-gray-100 dark:border-gray-700 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Connect Online
            </h3>

            <div className="space-y-4">
              <a
                href="https://github.com/NarayanSharma123"
                target="__blank"
                className="flex items-center justify-between px-6 py-4 bg-white dark:bg-[#0F172A] rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition group"
              >
                <span className="font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-600">
                  GitHub
                </span>
                <span className="text-gray-400 group-hover:text-blue-600">
                  →
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/narayan-bhojak-b01b533a4"
                target="__blank"
                className="flex items-center justify-between px-6 py-4 bg-white dark:bg-[#0F172A] rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition group"
              >
                <span className="font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-600">
                  LinkedIn
                </span>
                <span className="text-gray-400 group-hover:text-blue-600">
                  →
                </span>
              </a>

              <a
                href="https://www.instagram.com/riseafterfailure01/"
                target="__blank"
                className="flex items-center justify-between px-6 py-4 bg-white dark:bg-[#0F172A] rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition group"
              >
                <span className="font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-600">
                  Instagram
                </span>
                <span className="text-gray-400 group-hover:text-blue-600">
                  →
                </span>
              </a>
            </div>

            <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
              I typically respond within 24–48 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
