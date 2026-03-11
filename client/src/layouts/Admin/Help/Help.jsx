import api from "../../../utils/api";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loading from "../../../Pages/Loader/Loading";

const Help = () => {
  const [loading, setLoading] = useState(false);
  const [helpData, setHelpData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/help/all`,
        );
        setHelpData(res.data.help);
        toast.success("Fetch Help Center Data.");
      } catch (error) {
        toast.error("Fetch Help Center Data Error, Try again");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="w-full min-h-screen bg-gray-100 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100 break-words">
          {helpData?.title}
        </h1>

        <p className="text-gray-700 dark:text-gray-300 text-center mb-3 break-words">
          {helpData?.description}
        </p>

        <p className="text-gray-500 dark:text-gray-400 text-sm text-center mb-8 break-words">
          <b>Last Updated:</b>{" "}
          <span>
            {new Date(helpData?.updatedAt).toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </span>
        </p>

        <div className="space-y-6">
          {helpData?.rules?.map((rule, idx) => (
            <div
              key={idx}
              className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:shadow-md dark:hover:shadow-gray-900/40 transition duration-300 bg-white dark:bg-gray-800"
            >
              {rule.ruleNumber && (
                <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100 flex items-start gap-2 break-words">
                  <span className="shrink-0">{rule.ruleNumber}.</span>
                  <span className="flex-1 break-words min-w-0">
                    {rule.title}
                  </span>
                </h2>
              )}

              {!rule.ruleNumber && (
                <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100 break-words">
                  {rule.title}
                </h2>
              )}

              <p className="text-gray-600 dark:text-gray-300 mb-2 break-words">
                {rule.content}
              </p>

              {/* Render subtitles if any */}
              {rule.subtitle?.length > 0 && (
                <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700 dark:text-gray-300">
                  {rule.subtitle.map((sub, subIdx) => (
                    <li key={subIdx} className="break-words">
                      <strong>{sub.title}:</strong> {sub.subContent}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Help;
