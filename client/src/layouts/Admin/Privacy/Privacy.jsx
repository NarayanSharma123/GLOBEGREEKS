import api from "../../../utils/api";
import React, { useEffect, useState } from "react";
import { FiEdit2 } from "react-icons/fi";
import { toast } from "react-toastify";
import MainLoader from "../../../Pages/Loader/MainLoader";
import { useNavigate } from "react-router-dom";

const Privacy = () => {
  const [privacyData, setPrivacyData] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/privacy/all`,
        );
        setPrivacyData(res.data.policy);
        toast.success("Fetch Privacy Data");
        console.log("Fetch Privacy Data", res.data.policy);
      } catch (error) {
        toast.error("Fetch Privacy Data Error, Try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <MainLoader />;

  return (
    <div className="w-full min-h-screen bg-[#121212] py-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* EDIT BUTTON */}
        <div className="flex justify-end mb-5">
          <button
            type="button"
            onClick={() => navigate("/admin/privacy/manage")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#FF8C42]/40 bg-[#FF8C42]/10 text-[#FF8C42] text-sm font-semibold hover:bg-[#FF8C42] hover:text-white hover:border-[#FF8C42] transition-all duration-300 cursor-pointer"
          >
            <FiEdit2 size={16} />
            Edit Privacy Policy
          </button>
        </div>

        {/* HEADER */}
        <div className="mb-8 text-center">
          <div className="w-14 h-1 bg-gradient-to-r from-[#FF8C42] to-[#FF6B00] rounded-full mx-auto mb-5" />

          <h1 className="text-3xl sm:text-4xl wrap-break-word font-bold text-white tracking-tight mb-4">
            {privacyData?.title}
          </h1>

          <p className="text-[#A1A1AA] wrap-break-word text-sm sm:text-base leading-7 max-w-2xl mx-auto">
            {privacyData?.description}
          </p>

          <p className="text-[#737373] text-xs sm:text-sm mt-5">
            <span className="text-[#FF8C42] font-semibold">Last Updated:</span>{" "}
            {new Date(privacyData?.updatedAt).toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        {/* PRIVACY RULES */}
        <div className="space-y-4">
          {privacyData?.rules?.map((rule) => (
            <div
              key={rule._id}
              className="group border border-[#303030] rounded-xl p-5 sm:p-6 bg-[#101010] hover:border-[#FF8C42]/50 transition-all duration-300"
            >
              <h2 className="text-lg sm:text-xl font-semibold mb-3 text-white flex items-start gap-3">
                <span className="shrink-0 flex items-center justify-center min-w-8 h-8 px-2 rounded-lg bg-[#FF8C42]/10 text-[#FF8C42] text-sm font-bold">
                  {rule.ruleNumber}
                </span>

                <span className="flex-1 min-w-0 break-words pt-1 group-hover:text-[#FF8C42] transition-colors duration-300">
                  {rule.title}
                </span>
              </h2>

              <p className="text-[#A1A1AA] text-sm sm:text-base leading-7 break-words pl-0 sm:pl-11">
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
