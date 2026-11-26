import React, { useState } from "react";
import { MdKeyboardArrowUp, MdKeyboardArrowDown } from "react-icons/md";
import { FaQuestionCircle } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const Faqs = () => {
  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive((current) => (current === index ? null : index));
  };

  const faqs = [
    {
      id: 1,
      question: "What is GlobeGreeks?",
      answer:
        "GlobeGreeks is a blog website where I publish articles covering a wide range of topics in an easy-to-read and engaging manner.",
    },
    {
      id: 2,
      question: "What topics does this blog cover?",
      answer:
        "We publish content across multiple categories, including technology, business, finance, health, lifestyle, productivity, travel, and more.",
    },
    {
      id: 3,
      question: "How often do you publish new articles?",
      answer:
        "We regularly publish fresh and updated articles to keep readers informed about relevant topics, emerging trends, and useful insights.",
    },
    {
      id: 4,
      question: "Is the content beginner-friendly?",
      answer:
        "Yes. Our articles use clear, accessible language to help beginners understand complex topics without unnecessary confusion.",
    },
    {
      id: 5,
      question: "Is your content research-based?",
      answer:
        "We aim to publish well-researched content and verify important information using reliable sources wherever possible.",
    },
    {
      id: 6,
      question: "Is all the content free to read?",
      answer:
        "Yes. Our published articles are free to read, so everyone can explore the information available on GlobeGreeks.",
    },
    {
      id: 7,
      question: "Can I suggest a topic?",
      answer:
        "Absolutely. We welcome topic suggestions from readers. You can share your ideas with us through our contact page.",
    },
    {
      id: 8,
      question: "Do you accept guest posts?",
      answer:
        "We may consider high-quality guest contributions. Contact us with your proposal to discuss possible collaboration opportunities.",
    },
    {
      id: 9,
      question: "Do you provide practical advice?",
      answer:
        "Our goal is to share useful insights, practical guidance, and actionable tips that readers can apply in everyday life.",
    },
    {
      id: 10,
      question: "Are the opinions shared unbiased?",
      answer:
        "We aim to present information fairly, distinguish opinions from facts, and maintain transparency in our published content.",
    },
    {
      id: 11,
      question: "Do you update old articles?",
      answer:
        "We may periodically review and update articles to improve clarity and keep information relevant as circumstances change.",
    },
    {
      id: 12,
      question: "How can I contact GlobeGreeks?",
      answer:
        "Visit our contact page for inquiries, feedback, topic suggestions, or potential business collaborations.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#121212] py-16 text-[#F5F5F5] sm:py-20">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#FF6B00]/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-[#FF6B00]/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF8C42]">
            <FaQuestionCircle />
            Got Questions?
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Frequently Asked <span className="text-[#FF6B00]">Questions</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#B3B3B3] sm:text-base">
            Everything you need to know about GlobeGreeks, our articles, and how
            to get in touch with us.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#FF6B00]" />
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-5">
          {faqs.map((faq, index) => {
            const isOpen = active === index;
            const answerId = `faq-answer-${faq.id}`;

            return (
              <article
                key={faq.id}
                className={`group overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#FF6B00]/60 bg-[#1E1E1E]"
                    : "border-[#303030] bg-[#181818] hover:border-[#454545]"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggle(index)}
                  className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
                >
                  {/* Number */}
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors duration-300 ${
                      isOpen
                        ? "bg-[#FF6B00] text-[#121212]"
                        : "border border-[#303030] bg-[#252525] text-[#FF8C42] group-hover:border-[#FF6B00]/50"
                    }`}
                  >
                    {String(faq.id).padStart(2, "0")}
                  </span>

                  {/* Question Text */}
                  <span
                    className={`min-w-0 flex-1 text-sm font-semibold leading-6 transition-colors sm:text-base ${
                      isOpen
                        ? "text-[#FF8C42]"
                        : "text-[#F5F5F5] group-hover:text-white"
                    }`}
                  >
                    {faq.question}
                  </span>

                  {/* Toggle Icon */}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 border-[#FF6B00] bg-[#FF6B00] text-[#121212]"
                        : "border-[#383838] text-[#B3B3B3] group-hover:border-[#FF6B00]/50 group-hover:text-[#FF8C42]"
                    }`}
                  >
                    {isOpen ? (
                      <MdKeyboardArrowUp className="text-xl" />
                    ) : (
                      <MdKeyboardArrowDown className="text-xl" />
                    )}
                  </span>
                </button>

                {/* Answer */}
                <div
                  id={answerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`ml-[4.5rem] mr-4 border-t border-[#303030] transition-opacity duration-300 sm:mr-5 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <p className="py-4 text-sm leading-7 text-[#B3B3B3]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Contact CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#303030] bg-[#1E1E1E] p-6 text-center sm:mt-12 sm:flex-row sm:p-8 sm:text-left">
          <div>
            <h3 className="text-lg font-bold sm:text-xl">
              Still have questions?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#B3B3B3]">
              We would love to hear from you.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-3 text-sm font-bold text-[#121212] transition hover:bg-[#E85D04]"
          >
            Contact Us
            <FiArrowUpRight className="text-lg" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
