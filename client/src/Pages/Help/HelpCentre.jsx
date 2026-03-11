import api from "../../utils/api";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "../Loader/Loading";

const Support = () => {
  const [helpData, setHelpData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/help-center`,
        );
        setHelpData(res.data.help);
        toast.success("SuccessfullyFetched Help Center Data.");
      } catch (error) {
        toast.error("Fetch Help Center Data Error, Page refresh and Try again");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 py-36 px-6 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10 dark:bg-slate-800">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center dark:text-gray-100 break-words">
          {helpData?.title}
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-center mb-3 dark:text-gray-300 break-words">
          {helpData?.description}
        </p>

        {/* Last Updated */}
        <p className="text-gray-600 mb-8 text-center dark:text-gray-400 break-words">
          <b>Last Updated:</b>{" "}
          <span>
            {helpData?.updatedAt &&
              new Date(helpData.updatedAt).toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              })}
          </span>
        </p>

        {/* Rules */}
        {helpData?.rules?.map((rule, idx) => (
          <section key={idx} className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 dark:text-gray-200 flex items-start gap-2 break-words">
              {rule.ruleNumber && (
                <span className="shrink-0">{rule.ruleNumber}.</span>
              )}
              <span className="flex-1 break-words min-w-0">{rule.title}</span>
            </h2>

            <p className="text-gray-600 mb-4 dark:text-gray-400 break-words">
              {rule.content}
            </p>

            {/* Subtitles if any */}
            {rule.subtitle?.length > 0 && (
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                {rule.subtitle.map((sub, subIdx) => (
                  <div key={subIdx} className="break-words">
                    <h3 className="font-medium text-gray-800 dark:text-gray-200 break-words">
                      {sub.title}
                    </h3>
                    <p className="break-words">{sub.subContent}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};

export default Support;
