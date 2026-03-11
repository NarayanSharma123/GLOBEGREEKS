import React, { useState } from "react";
import { MdKeyboardArrowUp, MdKeyboardArrowDown } from "react-icons/md";

const Faqs = () => {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  const faqs = [
    {
      id: 1,
      question: "1. What is GlobeGreeks?",
      answer:
        "GlobeGreeks is a blog website where I personally publish daily articles, covering a wide range of topics in an easy-to-read and engaging manner.",
    },
    {
      id: 2,
      question: "2. What topics does this blog cover?",
      answer:
        "We publish content across multiple categories including technology, business, finance, health, lifestyle, productivity, travel, and more.",
    },
    {
      id: 3,
      question: "3. How often do you publish new articles?",
      answer:
        "We regularly publish fresh and updated articles to keep our readers informed with the latest trends and insights.",
    },
    {
      id: 4,
      question: "4. Is the content beginner-friendly?",
      answer:
        "Yes. Our articles are written in simple and easy-to-understand language so that beginners can grasp complex topics without confusion.",
    },
    {
      id: 5,
      question: "5. Is your content research-based?",
      answer:
        "We focus on well-researched and fact-checked information to ensure accuracy, reliability, and real value for our readers.",
    },
    {
      id: 6,
      question: "6. Is all the content free to read?",
      answer:
        "Yes. All articles on GlobeGreeks are completely free to access for everyone.",
    },
    {
      id: 7,
      question: "7. Can I suggest a topic?",
      answer:
        "Absolutely. We welcome topic suggestions from our readers. You can reach out to us through the contact page.",
    },
    {
      id: 8,
      question: "8. Do you accept guest posts?",
      answer:
        "We may accept high-quality guest contributions. Please contact us with your proposal for collaboration details.",
    },
    {
      id: 9,
      question: "9. Do you provide practical or actionable advice?",
      answer:
        "Yes. Our goal is to provide practical insights and actionable tips that readers can apply in real life.",
    },
    {
      id: 10,
      question: "10. Are the opinions shared on this blog unbiased?",
      answer:
        "We strive to provide honest and unbiased perspectives while maintaining transparency in our content.",
    },
    {
      id: 11,
      question: "11. Do you update old articles?",
      answer:
        "Yes. We periodically update our content to ensure information remains accurate and relevant.",
    },
    {
      id: 12,
      question: "12. How can I contact the blog team?",
      answer:
        "You can reach us through the contact page for inquiries, feedback, or business collaborations.",
    },
  ];

  return (
    <div className="w-full py-16 bg-[#FFF4A3] dark:bg-[#3F3A12]">
      {/* Heading */}
      <div className="flex justify-center mb-12">
        <h1 className="font-bold text-4xl text-gray-900 dark:text-gray-200 text-center tracking-wide">
          Frequently Asked Questions
        </h1>
      </div>

      {/* Grid Wrapper - 2 per row */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-6 items-start">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5"
          >
            {/* Question */}
            <button
              className="w-full flex items-center justify-between text-left cursor-pointer"
              onClick={() => toggle(index)}
            >
              <h2 className="font-semibold text-lg text-gray-800">
                {faq.question}
              </h2>

              <span className="text-2xl text-gray-600 transition-transform duration-300">
                {active === index ? (
                  <MdKeyboardArrowUp />
                ) : (
                  <MdKeyboardArrowDown />
                )}
              </span>
            </button>

            {/* Answer */}
            <div
              className={`overflow-hidden transition-all duration-500 ${
                active === index ? "max-h-40 mt-3" : "max-h-0"
              }`}
            >
              <p className="text-gray-600 text-sm leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faqs;
