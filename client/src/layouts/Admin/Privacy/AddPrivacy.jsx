import React, { useState } from "react";
import api from "../../../utils/api";
import { toast } from "react-toastify";
import Loading3 from "../../../Pages/Loader/Loading3";

const AddPrivacy = () => {
  const [privacyData, setPrivacyData] = useState({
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

  const handleAddPrivacyPolicy = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);
    try {
      const res = await api.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/privacy/add`,
        privacyData,
      );

      setPrivacyData({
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
      toast.success("Privacy Policy Added Successfully!");
    } catch (error) {
      toast.error("Error Add Privacy Data, Try again.");
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  // Handle main fields (title, description)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPrivacyData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle individual rule input changes
  const handleRuleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedRules = [...privacyData.rules];
    updatedRules[index][name] = value;
    setPrivacyData((prev) => ({ ...prev, rules: updatedRules }));
  };

  // Add new rule
  const addRule = () => {
    setPrivacyData((prev) => ({
      ...prev,
      rules: [
        ...prev.rules,
        { ruleNumber: prev.rules.length + 1, title: "", content: "" },
      ],
    }));
  };

  // Remove rule
  const removeRule = (index) => {
    const updatedRules = privacyData.rules.filter((_, i) => i !== index);
    // Re-number rules
    const renumberedRules = updatedRules.map((rule, idx) => ({
      ...rule,
      ruleNumber: idx + 1,
    }));
    setPrivacyData((prev) => ({ ...prev, rules: renumberedRules }));
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Add Privacy Policy
      </h1>

      <form onSubmit={handleAddPrivacyPolicy}>
        {/* Title & Description */}
        <div className="mb-4">
          <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={privacyData.title}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
          />
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
            Description
          </label>
          <textarea
            name="description"
            value={privacyData.description}
            onChange={handleChange}
            className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
          />
        </div>

        {/* Rules */}
        <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">
          Rules
        </h2>

        {privacyData.rules.map((rule, index) => (
          <div
            key={index}
            className="border border-gray-200 dark:border-gray-700 p-4 mb-4 rounded relative bg-gray-50 dark:bg-gray-700"
          >
            <span
              className="absolute top-2 right-2 text-red-500 dark:text-red-400 cursor-pointer"
              onClick={() => removeRule(index)}
            >
              Remove
            </span>

            <div className="mb-2">
              <label className="block font-medium mb-1 text-gray-700 dark:text-gray-200">
                Rule Number
              </label>
              <input
                type="number"
                name="ruleNumber"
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
                onChange={(e) => handleRuleChange(index, e)}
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
                onChange={(e) => handleRuleChange(index, e)}
                className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addRule}
          className="px-4 py-2 cursor-pointer bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add Rule
        </button>

        <br />
        <br />

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-400 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? <Loading3 /> : "Add Privacy Policy"}
        </button>
      </form>
    </div>
  );
};

export default AddPrivacy;
