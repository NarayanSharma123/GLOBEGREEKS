import React, { useState } from "react";
import api from "../../../utils/api";

import { AiFillDelete } from "react-icons/ai";
import { FaDeleteLeft } from "react-icons/fa6";
import { toast } from "react-toastify";
import Loading3 from "../../../Pages/Loader/Loading3";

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

  // Submit
  const handleAddHelp = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);
    try {
      await api.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/help/add`,
        helpData,
      );
      toast.success("Help Center Added Successfully!");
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
    } catch (error) {
      toast.error("Failed to adding Help Center, Try again.");
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Add Help Center
      </h1>

      <form onSubmit={handleAddHelp}>
        {/* Title */}
        <div className="mb-4">
          <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={helpData.title}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
            Description
          </label>
          <textarea
            name="description"
            value={helpData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Rules */}
        {helpData.rules.map((rule, ruleIndex) => (
          <div
            key={ruleIndex}
            className="border border-gray-200 dark:border-gray-700 p-4 mb-6 rounded relative bg-gray-50 dark:bg-gray-700"
          >
            <span
              className="absolute top-2 right-2 text-red-500 dark:text-red-400 text-2xl cursor-pointer"
              onClick={() => removeRule(ruleIndex)}
            >
              <AiFillDelete />
            </span>

            <div className="mb-2">
              <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
                Rule Number
              </label>
              <input
                type="number"
                value={rule.ruleNumber}
                readOnly
                className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200"
              />
            </div>

            <div className="mb-2">
              <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
                Rule Title
              </label>
              <input
                type="text"
                name="title"
                value={rule.title}
                onChange={(e) => handleRuleChange(ruleIndex, e)}
                className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
              />
            </div>

            <div className="mb-2">
              <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
                Rule Content
              </label>
              <textarea
                name="content"
                value={rule.content}
                onChange={(e) => handleRuleChange(ruleIndex, e)}
                className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
              />
            </div>

            {/* Subtitles */}
            <div className="ml-4 mt-4">
              <h3 className="font-semibold mb-2 text-gray-800 dark:text-gray-100">
                Subtitles
              </h3>

              {rule.subtitle.map((sub, subIndex) => (
                <div
                  key={subIndex}
                  className="border border-gray-200 dark:border-gray-600 p-3 mb-3 rounded relative bg-white dark:bg-gray-800"
                >
                  <span
                    className="absolute top-1 right-1 text-2xl text-red-500 dark:text-red-400 cursor-pointer"
                    onClick={() => removeSubtitle(ruleIndex, subIndex)}
                  >
                    <FaDeleteLeft />
                  </span>

                  <div className="mb-2">
                    <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
                      Subtitle Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={sub.title}
                      onChange={(e) =>
                        handleSubtitleChange(ruleIndex, subIndex, e)
                      }
                      className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
                      Subtitle Content
                    </label>
                    <textarea
                      name="subContent"
                      value={sub.subContent}
                      onChange={(e) =>
                        handleSubtitleChange(ruleIndex, subIndex, e)
                      }
                      className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => addSubtitle(ruleIndex)}
                className="px-3 py-1 cursor-pointer bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Add Subtitle
              </button>
            </div>
          </div>
        ))}

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0">
          <button
            type="button"
            onClick={addRule}
            className="px-4 py-2 w-fit cursor-pointer bg-green-600 text-white rounded hover:bg-green-700 mr-4"
          >
            Add Rule
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? <Loading3 /> : "Save Help Center"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddHelp;
