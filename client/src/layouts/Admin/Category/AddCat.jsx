import React, { useState, useEffect } from "react";
import { FiTag } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../utils/api";
import BtnLoader from "../../../Pages/Loader/BtnLoader";
import { toast } from "react-toastify";

const AddCat = () => {
  const [name, setName] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(false);

  const navigate = useNavigate();
  const { categoryId } = useParams();
  const isEditing = Boolean(categoryId);

  useEffect(() => {
    const GetCategoryById = async () => {
      try {
        if (!isEditing) return;

        setLoading(true);

        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/categories/${categoryId}`,
        );

        setName(res.data.category.name);
        setIsActive(res.data.category.isActive);
        console.log(res.data.category.isActive + " " + res.data.category.name);
      } catch (error) {
        console.log("Error while getting category:", error);
        setFetchError(true);
        toast.error(
          error.response?.data?.message || "Failed to fetch category!",
        );
      } finally {
        setLoading(false);
      }
    };

    GetCategoryById();
  }, [categoryId, isEditing]);

  const handleCategorySubmit = async (e) => {
    e.preventDefault();

    const categoryName = name.trim();
    if (!categoryName) {
      toast.error("Category name is required!");
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEditing) {
        await api.put(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/categories/edit/${categoryId}`,
          { name: categoryName, isActive },
        );

        toast.success("Category updated successfully!");
      } else {
        await api.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/categories/add`,
          { name: categoryName, isActive },
        );

        toast.success("Category added successfully!");
      }

      navigate("/admin/categories");
    } catch (error) {
      console.log("Error while saving category: ", error);
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#121212] text-[#F5F5F5] px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-sm text-[#FF8C42] mb-3">
          <FiTag size={16} />
          <span>Category Management</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          {isEditing ? "Update Category" : "Add Category"}
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          {isEditing
            ? "Update your category details and manage its status."
            : "Create a new category to organize your blog content."}
        </p>
      </div>

      {/* Form */}
      <form
        className="w-full max-w-2xl space-y-8"
        onSubmit={handleCategorySubmit}
      >
        {/* Category Name */}
        <div className="space-y-3">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-300"
          >
            Category Name
          </label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="e.g. Technology"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
            className="w-full h-12 px-4 bg-[#1b1b1b] border border-[#353535] rounded-lg text-white placeholder:text-gray-600 outline-none transition-all duration-200 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30"
          />
        </div>

        {/* Category Status */}
        <div className="flex items-center justify-between gap-5 py-5 border-y border-[#292929]">
          <div>
            <h3 className="text-sm font-medium text-gray-200">
              Category Status
            </h3>

            <p className="text-xs text-gray-500 mt-1">
              Control whether this category is active or inactive.
            </p>
          </div>

          <button
            type="button"
            aria-label="Toggle category status"
            aria-pressed={isActive}
            disabled={loading || fetchError}
            onClick={() => setIsActive(!isActive)}
            className={`relative w-12 h-6 rounded-full transition-all cursor-pointer duration-300 shrink-0 ${
              isActive ? "bg-[#FF6B00]" : "bg-[#444444]"
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
                isActive ? "left-7" : "left-1"
              }`}
            />
          </button>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isActive ? "bg-[#22C55E]" : "bg-gray-500"
            }`}
          />

          <span className="text-xs text-gray-400">
            {isActive ? "Category will be active" : "Category will be inactive"}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3 pt-3">
          <button
            type="button"
            className="px-5 h-11 rounded-lg border border-[#383838] text-gray-300 cursor-pointer text-sm font-medium hover:bg-[#222222] hover:text-white transition-all duration-200"
            onClick={() => navigate("/admin/categories")}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting || loading || fetchError}
            className="inline-flex items-center justify-center px-6 h-11 min-w-[78px] rounded-lg bg-[#FF6B00] text-white text-sm font-semibold hover:bg-[#FF8126] transition-all duration-200 cursor-pointer disabled:opacity-80 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <BtnLoader />
            ) : isEditing ? (
              "Update Category"
            ) : (
              "Add Category"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCat;
