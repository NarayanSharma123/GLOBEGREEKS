import api from "../../utils/api";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loading from "../Loader/Loading";

const TermsConditions = () => {
  const [termsData, setTermsData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/terms`,
        );
        setTermsData(res.data.terms);
        toast.success("Successfully Fetched  Terms & Conditions Data");
      } catch (error) {
        toast.error("Fetched Terms & Conditions Data Error, Try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="min-h-[100vh] bg-gray-50 py-36 px-6 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10 dark:bg-slate-800">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center dark:text-gray-100 break-words">
          {termsData?.title}
        </h1>

        {/* Description */}
        <p className="text-gray-700 text-center mb-3 dark:text-gray-300 break-words">
          {termsData?.description}
        </p>

        {/* Last Updated */}
        <p className="text-gray-600 mb-8 text-center dark:text-gray-400 break-words">
          <b>Last Updated:</b>{" "}
          <span>
            {termsData?.updatedAt &&
              new Date(termsData.updatedAt).toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              })}
          </span>
        </p>

        {/* Dynamic Rules */}
        <div className="space-y-8">
          {termsData?.rules?.map((rule) => (
            <section key={rule._id || rule.ruleNumber}>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3 dark:text-gray-200 flex items-start gap-2 break-words">
                {rule.ruleNumber && (
                  <span className="shrink-0">{rule.ruleNumber}.</span>
                )}
                <span className="flex-1 break-words min-w-0">{rule.title}</span>
              </h2>

              <p className="text-gray-600 leading-relaxed dark:text-gray-400 break-words">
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

export default TermsConditions;
