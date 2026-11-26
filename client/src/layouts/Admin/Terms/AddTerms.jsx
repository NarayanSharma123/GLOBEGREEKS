import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { toast } from "react-toastify";
import BtnLoader from "../../../Pages/Loader/BtnLoader";
import { useNavigate } from "react-router-dom";

const AddTerms = () => {
  const [termsData, setTermsData] = useState({
    title: "",
    description: "",
    rules: [
      {
        ruleNumber: 1,
        title: "",
        content: "",
      },
    ],
  });

  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/terms/all`,
        );
        setTermsData(res.data.terms);

        toast.success("Fetch Terms & Conditions Data,");
      } catch (error) {
        toast.error("Fetch Terms & Conditions Data Error, Try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmitTerms = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setLoading(true);

    try {
      const res = await api.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/terms/add`,
        termsData,
      );

      setTermsData({
        title: "",
        description: "",
        rules: [
          {
            ruleNumber: 1,
            title: "",
            content: "",
          },
        ],
      });

      toast.success("Terms & Conditions Added Successfully!");
      navigate("/admin/terms");
    } catch (error) {
      toast.error("Error Add Terms & Conditions Data, Try again.");
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  // Handle main fields (title, description)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTermsData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle individual rule input changes
  const handleRuleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedRules = [...termsData.rules];
    updatedRules[index][name] = value;
    setTermsData((prev) => ({ ...prev, rules: updatedRules }));
  };

  // Add new rule
  const addRule = () => {
    setTermsData((prev) => ({
      ...prev,
      rules: [
        ...prev.rules,
        { ruleNumber: prev.rules.length + 1, title: "", content: "" },
      ],
    }));
  };

  // Remove rule
  const removeRule = (index) => {
    const updatedRules = termsData.rules.filter((_, i) => i !== index);
    // Re-number rules
    const renumberedRules = updatedRules.map((rule, idx) => ({
      ...rule,
      ruleNumber: idx + 1,
    }));
    setTermsData((prev) => ({ ...prev, rules: renumberedRules }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* HEADER */}
      <div className="mb-7">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Terms & Conditions Management
        </h1>
        <p className="text-sm text-[#888888] mt-2">
          Create, manage and maintain your website's Terms & Conditions.
        </p>
      </div>

      <form onSubmit={handleSubmitTerms} className="space-y-6">
        {/* TITLE */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={termsData.title}
            onChange={handleChange}
            placeholder="Enter terms and conditions title"
            className="w-full bg-[#101010] border border-[#303030] text-white placeholder:text-[#666666] px-4 py-3 rounded-lg outline-none transition-all duration-300 focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/30"
          />
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={termsData.description}
            onChange={handleChange}
            rows={4}
            placeholder="Write a short description..."
            className="w-full bg-[#101010] border border-[#303030] text-white placeholder:text-[#666666] px-4 py-3 rounded-lg outline-none resize-y transition-all duration-300 focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/30"
          />
        </div>

        {/* RULES HEADER */}
        <div className="flex items-center justify-between gap-3 border-b border-[#303030] pb-3">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Terms & Conditions Rules
            </h2>
            <p className="text-xs text-[#777777] mt-1">
              Add the rules and conditions for your website.
            </p>
          </div>

          <span className="shrink-0 text-sm font-medium text-[#FF8C42] bg-[#FF8C42]/10 px-3 py-1.5 rounded-lg">
            {termsData.rules.length} Rules
          </span>
        </div>

        {/* RULES */}
        {termsData.rules.map((rule, index) => (
          <div
            key={index}
            className="relative border border-[#303030] bg-[#101010] rounded-xl p-4 sm:p-5 space-y-4 transition-all duration-300 hover:border-[#FF8C42]/40"
          >
            {/* RULE HEADER */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#252525]">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#FF8C42]/10 text-[#FF8C42] font-bold text-sm">
                  {rule.ruleNumber}
                </span>

                <h3 className="text-white font-semibold">
                  Rule {rule.ruleNumber}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => removeRule(index)}
                className="text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer"
              >
                Remove
              </button>
            </div>

            {/* RULE NUMBER */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Rule Number
              </label>
              <input
                type="number"
                name="ruleNumber"
                value={rule.ruleNumber}
                readOnly
                className="w-full bg-[#181818] border border-[#303030] text-[#888888] px-4 py-3 rounded-lg outline-none cursor-not-allowed"
              />
            </div>

            {/* RULE TITLE */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Rule Title
              </label>
              <input
                type="text"
                name="title"
                value={rule.title}
                onChange={(e) => handleRuleChange(index, e)}
                placeholder="Enter rule title"
                className="w-full bg-[#181818] border border-[#303030] text-white placeholder:text-[#666666] px-4 py-3 rounded-lg outline-none transition-all duration-300 focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/30"
              />
            </div>

            {/* RULE CONTENT */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Rule Content
              </label>
              <textarea
                name="content"
                value={rule.content}
                onChange={(e) => handleRuleChange(index, e)}
                rows={4}
                placeholder="Write rule details..."
                className="w-full bg-[#181818] border border-[#303030] text-white placeholder:text-[#666666] px-4 py-3 rounded-lg outline-none resize-y transition-all duration-300 focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/30"
              />
            </div>
          </div>
        ))}

        {/* ADD RULE */}
        <button
          type="button"
          onClick={addRule}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-dashed border-[#FF8C42]/50 text-[#FF8C42] hover:bg-[#FF8C42]/10 hover:border-[#FF8C42] transition-all duration-300 cursor-pointer font-medium text-sm"
        >
          <span className="text-lg leading-none">+</span>
          Add Another Rule
        </button>

        {/* SUBMIT */}
        <div className="pt-5 border-t border-[#303030]">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 min-w-44 px-7 py-3 rounded-lg bg-gradient-to-r from-[#FF8C42] to-[#FF6B00] text-white font-semibold text-sm hover:shadow-lg hover:shadow-orange-500/20 hover:brightness-110 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? <BtnLoader /> : "Save Terms & Conditions"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTerms;
