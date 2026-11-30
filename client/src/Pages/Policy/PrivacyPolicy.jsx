import api from "../../utils/api";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import MainLoader from "../Loader/MainLoader";

const PrivacyPolicy = () => {
  const [privacyData, setPrivacyData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/privacy-policy`,
        );
        setPrivacyData(res.data.policy);
        toast.success("Successfully Fetched Privacy Data");
      } catch (error) {
        toast.error("Something went wrong, Please try again");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <MainLoader />;

  return (
    <div className="min-h-screen bg-[#121212] px-4 py-8 text-[#F5F5F5] sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#303030] bg-[#181818] shadow-2xl shadow-black/20">
        {/* Top Accent */}
        <div className="h-1 w-full bg-gradient-to-r from-[#FF6B00] via-[#FF8C42] to-transparent" />

        <div className="p-5 sm:p-8 md:p-10">
          {/* Title */}
          <h1 className="mb-6 break-words text-center text-3xl font-extrabold tracking-tight text-[#F5F5F5] sm:text-4xl">
            {privacyData?.title}
          </h1>

          {/* Description */}
          <p className="mx-auto mb-5 max-w-2xl break-words text-center text-sm leading-7 text-[#B3B3B3] sm:text-base">
            {privacyData?.description}
          </p>

          {/* Last Updated */}
          <p className="mb-10 text-center text-xs text-[#858585] sm:text-sm">
            <span className="font-semibold text-[#FF8C42]">Last Updated:</span>{" "}
            {privacyData?.updatedAt &&
              new Date(privacyData.updatedAt).toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              })}
          </p>

          {/* Divider */}
          <div className="mb-8 h-px bg-[#303030]" />

          {/* Dynamic Privacy Rules */}
          <div className="space-y-6">
            {privacyData?.rules?.map((rule) => (
              <section
                key={rule._id || rule.ruleNumber}
                className="rounded-xl border border-[#303030] bg-[#1E1E1E] p-5 transition-colors duration-200 hover:border-[#FF6B00]/40 sm:p-6"
              >
                {/* Rule Title */}
                <h2 className="mb-4 flex min-w-0 items-start gap-3 break-words text-lg font-bold leading-snug text-[#F5F5F5] sm:text-xl">
                  {rule.ruleNumber && (
                    <span className="shrink-0 rounded-lg bg-[#FF6B00]/10 px-2.5 py-1 text-sm font-bold text-[#FF8C42]">
                      {rule.ruleNumber}.
                    </span>
                  )}

                  <span className="min-w-0 flex-1 break-words pt-0.5">
                    {rule.title}
                  </span>
                </h2>

                {/* Rule Content */}
                <p className="break-words text-sm leading-7 text-[#B3B3B3] sm:text-base">
                  {rule.content}
                </p>

                {/* Dynamic Subtitles */}
                {rule.subtitle?.length > 0 && (
                  <ul className="mt-5 space-y-4 border-l-2 border-[#FF6B00]/40 pl-4 sm:pl-5">
                    {rule.subtitle.map((sub, idx) => (
                      <li key={idx} className="min-w-0 break-words">
                        <strong className="font-semibold leading-relaxed text-[#FF8C42]">
                          {sub.title}:
                        </strong>{" "}
                        <span className="text-sm leading-7 text-[#B3B3B3] sm:text-base">
                          {sub.subContent}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
 