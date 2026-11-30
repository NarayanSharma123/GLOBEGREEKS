import React, { useState, useEffect } from "react";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import api from "../../../utils/api";
import { useNavigate } from "react-router-dom";
import MainLoader from "../../../Pages/Loader/MainLoader";
import { toast } from "react-toastify";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sortSelected, setSortSelected] = useState("all");

  const navigate = useNavigate();

  // const {categoryId} =

  const GetAllCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/categories`,
      );

      setCategories(res.data.categories || []);

      if (res.data.categories.length > 0) {
        toast.success("Categories loaded successfully!");
      } else {
        toast.info("No categories available at the moment.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetAllCategories();
  }, []);

  // Delete category
  const handleDeleteCategory = async (categoryId) => {
    try {
      const confirmDeleteBlog = window.confirm(
        "Are you sure you want to delete this category?",
      );
      if (!confirmDeleteBlog) return;

      await api.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/categories/delete/${categoryId}`,
      );

      setCategories((prevCat) =>
        prevCat.filter((cat) => cat?._id !== categoryId),
      );
      GetAllCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    }
  };

  const handleFiltering = () => {
    const categoriesCopy = Array.isArray(categories) ? [...categories] : [];
    if (sortSelected === "all") {
      return categoriesCopy;
    }

    if (sortSelected === "active") {
      return categoriesCopy.filter((category) => category?.isActive === true);
    }

    if (sortSelected === "inactive") {
      return categoriesCopy.filter((category) => category?.isActive === false);
    }
  };

  if (loading) return <MainLoader />;

  return (
    <div className="w-full min-h-screen text-[#F5F5F5] space-y-6">
      {/* Header */}
      <div className="w-full flex flex-wrap gap-4 px-4 py-4 justify-between items-center bg-[#101010] border border-[#292929] rounded-xl">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold">Categories</h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage and organize your blog categories.
          </p>
        </div>

        <button
          className="bg-[#FF8C42] hover:bg-[#FF6B00] text-[#121212] flex items-center gap-2 px-4 py-2.5 rounded-lg cursor-pointer font-semibold text-sm transition-all duration-300"
          onClick={() => navigate("add")}
        >
          <FiPlus className="text-lg" />
          New Category
        </button>
      </div>

      {/* Category Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#101010] border border-[#292929] rounded-xl p-4">
          <p className="text-sm text-gray-400">Total Categories</p>
          <h2 className="text-2xl font-semibold mt-2">
            {handleFiltering()?.length}
          </h2>
        </div>

        <div className="bg-[#101010] border border-[#292929] rounded-xl p-4">
          <p className="text-sm text-gray-400">Active Categories</p>
          <h2 className="text-2xl font-semibold text-[#FF8C42] mt-2">
            {categories?.filter((cat) => cat.isActive).length}
          </h2>
        </div>

        <div className="bg-[#101010] border border-[#292929] rounded-xl p-4">
          <p className="text-sm text-gray-400">Total Posts</p>
          <h2 className="text-2xl font-semibold mt-2">
            {categories?.reduce(
              (total, cat) => total + (Number(cat.postCount) || 0),
              0,
            )}
          </h2>
        </div>
      </div>

      {/* Categories Table */}
      <div className="w-full bg-[#101010] border border-[#292929] rounded-xl overflow-hidden">
        <div className="px-4 py-4 border-b border-[#292929] flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">All Categories</h2>
            <p className="text-xs text-gray-500 mt-1">
              View and manage all available categories.
            </p>
          </div>

          {/* SORT DROPDOWN */}
          <div className="relative w-full sm:w-[190px]">
            <button
              type="button"
              onClick={() => {
                setSortOpen(!sortOpen);
              }}
              className={`flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-[#0D0D0D] px-3.5 text-sm font-medium transition ${
                sortOpen
                  ? "border-[#FF6B00]/70 ring-2 ring-[#FF6B00]/10"
                  : "border-[#303030] hover:border-[#FF6B00]/50"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <svg
                  className="h-4 w-4 shrink-0 text-[#FF8A35]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M7 12h10m-7 6h4"
                  />
                </svg>

                <span className="truncate text-[#D0D0D0]">
                  {sortSelected === "all"
                    ? "Filter by status"
                    : sortSelected === "active"
                      ? "Active"
                      : "InActive"}
                </span>
              </span>

              <svg
                className={`h-4 w-4 shrink-0 text-[#777777] transition-transform duration-200 ${
                  sortOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="m7 10 5 5 5-5"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {sortOpen && (
              <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-full overflow-hidden rounded-xl border border-[#353535] bg-[#181818] p-1.5 shadow-2xl shadow-black/50">
                {[
                  { label: "All Categories", value: "all" },
                  { label: "Active", value: "active" },
                  { label: "InActive", value: "inactive" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSortSelected(option.value);
                      setSortOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                      sortSelected === option.value
                        ? "bg-[#FF6B00]/10 text-[#FF8A35]"
                        : "text-[#B3B3B3] hover:bg-[#252525] hover:text-white"
                    }`}
                  >
                    <span>{option.label}</span>

                    {sortSelected === option.value && (
                      <svg
                        className="h-4 w-4 text-[#FF8A35]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="m5 12 4 4L19 6"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#1E1E1E]">
              <tr className="text-xs uppercase tracking-wider text-gray-400">
                <th className="px-5 py-4 font-semibold">Category Name</th>
                <th className="px-5 py-4 font-semibold">Posts</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#292929]">
              {handleFiltering()
                ?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                ?.map((cat) => (
                  <tr
                    key={cat.name}
                    className="hover:bg-[#1C1C1C] transition-colors duration-200"
                  >
                    {/* Category Name */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 shrink-0 rounded-lg bg-[#FF8C42]/10 flex items-center justify-center text-[#FF8C42] font-semibold text-sm">
                          {cat.name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-[#F5F5F5]">
                          {cat.name}
                        </span>
                      </div>
                    </td>

                    {/* Post Count */}
                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-300 font-medium">
                        {cat?.postCount}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                          cat.isActive
                            ? "bg-green-500/10 text-green-400"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            cat.isActive ? "bg-green-400" : "bg-red-400"
                          }`}
                        />
                        {cat.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          title="Edit Category"
                          className="p-2 rounded-lg text-gray-400 hover:text-[#FF8C42] hover:bg-[#FF8C42]/10 transition-all duration-200 cursor-pointer"
                          onClick={() =>
                            navigate(`/admin/categories/edit/${cat?._id}`)
                          }
                        >
                          <FiEdit2 className="text-base" />
                        </button>

                        <button
                          title="Delete Category"
                          className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 cursor-pointer"
                          onClick={() => handleDeleteCategory(cat?._id)}
                        >
                          <FiTrash2 className="text-base" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-5 py-4 border-t border-[#292929] flex flex-wrap justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            Showing {handleFiltering()?.length} categories
          </p>
          <p className="text-xs text-gray-500">
            Total: {handleFiltering()?.length} records
          </p>
        </div>
      </div>
    </div>
  );
};

export default Categories;
