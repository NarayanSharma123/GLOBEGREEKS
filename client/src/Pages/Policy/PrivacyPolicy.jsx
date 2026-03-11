import api from "../../utils/api";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loading from "../Loader/Loading";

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

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0F172A] py-36 px-6">
      <div className="max-w-4xl mx-auto bg-white dark:bg-[#1E293B] shadow-xl rounded-2xl p-10">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center break-words">
          {privacyData?.title}
        </h1>

        {/* Description */}
        <p className="text-gray-700 dark:text-gray-300 text-center mb-3 break-words">
          {privacyData?.description}
        </p>

        {/* Last Updated */}
        <p className="text-gray-600 dark:text-gray-400 mb-8 text-center break-words">
          <b>Last Updated:</b>{" "}
          <span>
            {privacyData?.updatedAt &&
              new Date(privacyData.updatedAt).toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              })}
          </span>
        </p>

        {/* Dynamic Rules */}
        <div className="space-y-8">
          {privacyData?.rules?.map((rule) => (
            <section key={rule._id || rule.ruleNumber}>
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3 flex items-start gap-2 break-words">
                {rule.ruleNumber && (
                  <span className="shrink-0">{rule.ruleNumber}.</span>
                )}
                <span className="flex-1 break-words min-w-0">{rule.title}</span>
              </h2>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed break-words">
                {rule.content}
              </p>

              {/* Future Subtitles */}
              {rule.subtitle?.length > 0 && (
                <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700 dark:text-gray-300">
                  {rule.subtitle.map((sub, idx) => (
                    <li key={idx} className="break-words">
                      <strong>{sub.title}:</strong> {sub.subContent}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
