import api from "../../../utils/api";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loading from "../../../Pages/Loader/Loading";

const Privacy = () => {
  const [privacyData, setPrivacyData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/privacy/all`,
        );
        setPrivacyData(res.data.policy);
        toast.success("Fetch Privacy Data");
      } catch (error) {
        toast.error("Fetch Privacy Data Error, Try again.");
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
        <h1 className="text-3xl wrap-break-word font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
          {privacyData?.title}
        </h1>

        <p className="text-gray-700 wrap-break-word dark:text-gray-300 text-center mb-3">
          {privacyData?.description}
        </p>

        <p className="text-gray-500 dark:text-gray-400 text-sm text-center mb-8">
          <b>Last Updated:</b>{" "}
          <span>
            {new Date(privacyData?.updatedAt).toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </span>
        </p>

        <div className="space-y-6">
          {privacyData?.rules?.map((rule) => (
            <div
              key={rule._id}
              className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:shadow-md dark:hover:shadow-gray-900/40 transition duration-300 bg-white dark:bg-gray-800"
            >
              <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100 flex items-start gap-2">
                <span className="shrink-0">{rule.ruleNumber}.</span>
                <span className="flex-1 break-words min-w-0">{rule.title}</span>
              </h2>

              <p className="text-gray-600 dark:text-gray-300 break-words">
                {rule.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Privacy;
