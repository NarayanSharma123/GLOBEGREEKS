import React from "react";
import AdContainer from "../Ads/AdContainer";

const About = () => {
  return (
    <div className="bg-gray-50 dark:bg-[#020617] min-h-screen text-gray-800 dark:text-gray-200 pt-16">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100">
          About GLOBEGREEKS
        </h1>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          GLOBEGREEKS is a modern blogging platform dedicated to sharing
          insightful, practical, and engaging content across technology, trends,
          knowledge, and global perspectives.
        </p>
      </section>

      {/* Our Story */}
      <section className="bg-white dark:bg-[#0F172A] py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-semibold mb-6 text-center dark:text-gray-100">
            Our Story
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
            GLOBEGREEKS was created with a simple mission — to make knowledge
            accessible, easy to understand, and valuable for everyone. In a
            world full of information, we focus on delivering clarity,
            authenticity, and meaningful insights.
          </p>
        </div>
      </section>

      <AdContainer />

      {/* What We Cover */}
      <section className="py-16 bg-gray-50 dark:bg-[#020617]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-12 dark:text-gray-100">
            What We Cover
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold mb-3 dark:text-gray-100">
                Technology
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Latest tech trends, tutorials, and insights that help you stay
                updated in the digital world.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold mb-3 dark:text-gray-100">
                Knowledge
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Informative articles designed to simplify complex topics into
                easy-to-understand content.
              </p>
            </div>

            <div className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm">
              <h3 className="text-xl font-semibold mb-3 dark:text-gray-100">
                Global Insights
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Perspectives, trends, and ideas from around the world that
                broaden your thinking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-white dark:bg-[#0F172A] py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-6 dark:text-gray-100">
            Our Mission
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Our mission is to provide reliable, engaging, and valuable content
            that empowers readers to learn, grow, and stay informed. We believe
            that knowledge should inspire action and curiosity.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50 dark:bg-[#020617]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-10 dark:text-gray-100">
            Why GLOBEGREEKS?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-gray-600 dark:text-gray-400">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Authentic Content
              </h4>
              <p>Well-researched and thoughtfully written articles.</p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Reader-Focused
              </h4>
              <p>Content designed with clarity and simplicity in mind.</p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Consistent Updates
              </h4>
              <p>Regular posts to keep you informed and ahead.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-white dark:bg-[#0F172A] py-12 text-center">
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Thank you for being a part of the GLOBEGREEKS community.
        </p>
      </section>
    </div>
  );
};

export default About;
