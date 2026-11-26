import React, { useEffect, useState } from "react";
import api from "../../../utils/api";

import { AiFillDelete } from "react-icons/ai";
import { FaDeleteLeft } from "react-icons/fa6";
import { toast } from "react-toastify";
import BtnLoader from "../../../Pages/Loader/BtnLoader";
import { useNavigate } from "react-router-dom";

const AddHelp = () => {
  const [helpData, setHelpData] = useState({
    title: "",
    description: "",
    rules: [
      {
        ruleNumber: 1,
        title: "",
        content: "",
        subtitle: [{ title: "", subContent: "" }],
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

  // Submit
  const handleSubmitHelp = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);
    try {
      await api.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/help/add`,
        helpData,
      );
      // Reset form
      setHelpData({
        title: "",
        description: "",
        rules: [
          {
            ruleNumber: 1,
            title: "",
            content: "",
            subtitle: [{ title: "", subContent: "" }],
          },
        ],
      });

      toast.success("Help Center Added Successfully!");
      navigate("/admin/help");
    } catch (error) {
      toast.error("Failed to adding Help Center, Try again.");
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  // Main fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setHelpData((prev) => ({ ...prev, [name]: value }));
  };

  // Rule change
  const handleRuleChange = (ruleIndex, e) => {
    const { name, value } = e.target;
    const updatedRules = [...helpData.rules];
    updatedRules[ruleIndex][name] = value;
    setHelpData((prev) => ({ ...prev, rules: updatedRules }));
  };

  // Add Rule
  const addRule = () => {
    setHelpData((prev) => ({
      ...prev,
      rules: [
        ...prev.rules,
        {
          ruleNumber: prev.rules.length + 1,
          title: "",
          content: "",
          subtitle: [{ title: "", subContent: "" }],
        },
      ],
    }));
  };

  // Remove Rule
  const removeRule = (ruleIndex) => {
    const updatedRules = helpData.rules.filter((_, i) => i !== ruleIndex);
    const renumberedRules = updatedRules.map((rule, idx) => ({
      ...rule,
      ruleNumber: idx + 1,
    }));
    setHelpData((prev) => ({ ...prev, rules: renumberedRules }));
  };

  // Subtitle change
  const handleSubtitleChange = (ruleIndex, subIndex, e) => {
    const { name, value } = e.target;
    const updatedRules = [...helpData.rules];
    updatedRules[ruleIndex].subtitle[subIndex][name] = value;
    setHelpData((prev) => ({ ...prev, rules: updatedRules }));
  };

  // Add Subtitle
  const addSubtitle = (ruleIndex) => {
    const updatedRules = [...helpData.rules];
    updatedRules[ruleIndex].subtitle.push({ title: "", subContent: "" });
    setHelpData((prev) => ({ ...prev, rules: updatedRules }));
  };

  // Remove Subtitle
  const removeSubtitle = (ruleIndex, subIndex) => {
    const updatedRules = [...helpData.rules];
    updatedRules[ruleIndex].subtitle = updatedRules[ruleIndex].subtitle.filter(
      (_, i) => i !== subIndex,
    );
    setHelpData((prev) => ({ ...prev, rules: updatedRules }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* HEADER */}
      <div className="mb-7">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Help Center Management
        </h1>
        <p className="text-sm text-[#888888] mt-2">
          Create, manage and maintain your website's Help Center.
        </p>
      </div>

      <form onSubmit={handleSubmitHelp} className="space-y-6">
        {/* TITLE */}
        <div>
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Title
          </label>

          <input
            type="text"
            name="title"
            value={helpData.title}
            onChange={handleChange}
            placeholder="Enter help center title"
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
            value={helpData.description}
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
              Help Center Rules
            </h2>
            <p className="text-xs text-[#777777] mt-1">
              Organize your help content into different sections.
            </p>
          </div>

          <span className="shrink-0 text-sm font-medium text-[#FF8C42] bg-[#FF8C42]/10 px-3 py-1.5 rounded-lg">
            {helpData.rules.length} Rules
          </span>
        </div>

        {/* RULES */}
        {helpData.rules.map((rule, ruleIndex) => (
          <div
            key={ruleIndex}
            className="border border-[#303030] bg-[#101010] rounded-xl p-4 sm:p-5 space-y-5 transition-all duration-300 hover:border-[#FF8C42]/40"
          >
            {/* RULE HEADER */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#252525]">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#FF8C42]/10 text-[#FF8C42] font-bold text-sm">
                  {rule.ruleNumber}
                </span>

                <div>
                  <h3 className="text-white font-semibold">
                    Rule {rule.ruleNumber}
                  </h3>
                  <p className="text-xs text-[#777777]">Main help section</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => removeRule(ruleIndex)}
                title="Remove Rule"
                className="flex items-center justify-center w-9 h-9 rounded-lg text-red-400 bg-red-500/5 hover:bg-red-500/15 hover:text-red-300 transition-all duration-200 cursor-pointer"
              >
                <AiFillDelete size={18} />
              </button>
            </div>

            {/* RULE NUMBER */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Rule Number
              </label>

              <input
                type="number"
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
                onChange={(e) => handleRuleChange(ruleIndex, e)}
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
                onChange={(e) => handleRuleChange(ruleIndex, e)}
                rows={4}
                placeholder="Write rule details..."
                className="w-full bg-[#181818] border border-[#303030] text-white placeholder:text-[#666666] px-4 py-3 rounded-lg outline-none resize-y transition-all duration-300 focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/30"
              />
            </div>

            {/* SUBTITLES SECTION */}
            <div className="border-t border-[#303030] pt-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Subtitles
                  </h3>
                  <p className="text-xs text-[#777777] mt-1">
                    Add supporting points under this rule.
                  </p>
                </div>

                <span className="shrink-0 text-xs font-medium text-[#FF8C42] bg-[#FF8C42]/10 px-3 py-1.5 rounded-lg">
                  {rule.subtitle.length} Items
                </span>
              </div>

              {/* SUBTITLE LIST */}
              <div className="space-y-3">
                {rule.subtitle.map((sub, subIndex) => (
                  <div
                    key={subIndex}
                    className="relative bg-[#181818] border border-[#303030] rounded-lg p-4 space-y-4 hover:border-[#FF8C42]/30 transition-all duration-300"
                  >
                    {/* SUBTITLE HEADER */}
                    <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#303030]">
                      <span className="text-sm font-medium text-[#FF8C42]">
                        Subtitle {subIndex + 1}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeSubtitle(ruleIndex, subIndex)}
                        title="Remove Subtitle"
                        className="flex items-center justify-center w-8 h-8 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 cursor-pointer"
                      >
                        <FaDeleteLeft size={17} />
                      </button>
                    </div>

                    {/* SUBTITLE TITLE */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Subtitle Title
                      </label>

                      <input
                        type="text"
                        name="title"
                        value={sub.title}
                        onChange={(e) =>
                          handleSubtitleChange(ruleIndex, subIndex, e)
                        }
                        placeholder="Enter subtitle title"
                        className="w-full bg-[#101010] border border-[#303030] text-white placeholder:text-[#666666] px-4 py-3 rounded-lg outline-none transition-all duration-300 focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/30"
                      />
                    </div>

                    {/* SUBTITLE CONTENT */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Subtitle Content
                      </label>

                      <textarea
                        name="subContent"
                        value={sub.subContent}
                        onChange={(e) =>
                          handleSubtitleChange(ruleIndex, subIndex, e)
                        }
                        rows={3}
                        placeholder="Write subtitle details..."
                        className="w-full bg-[#101010] border border-[#303030] text-white placeholder:text-[#666666] px-4 py-3 rounded-lg outline-none resize-y transition-all duration-300 focus:border-[#FF8C42] focus:ring-1 focus:ring-[#FF8C42]/30"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* ADD SUBTITLE */}
              <button
                type="button"
                onClick={() => addSubtitle(ruleIndex)}
                className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-[#FF8C42]/50 text-[#FF8C42] hover:bg-[#FF8C42]/10 hover:border-[#FF8C42] transition-all duration-300 cursor-pointer text-sm font-medium"
              >
                <span className="text-lg leading-none">+</span>
                Add Subtitle
              </button>
            </div>
          </div>
        ))}

        {/* BOTTOM ACTIONS */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-5 border-t border-[#303030]">
          {/* ADD RULE */}
          <button
            type="button"
            onClick={addRule}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#FF8C42]/50 text-[#FF8C42] hover:bg-[#FF8C42]/10 hover:border-[#FF8C42] transition-all duration-300 cursor-pointer font-medium text-sm"
          >
            <span className="text-lg leading-none">+</span>
            Add Another Rule
          </button>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 min-w-44 px-7 py-3 rounded-lg bg-gradient-to-r from-[#FF8C42] to-[#FF6B00] text-white font-semibold text-sm hover:shadow-lg hover:shadow-orange-500/20 hover:brightness-110 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? <BtnLoader /> : "Save Help Center"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddHelp;
