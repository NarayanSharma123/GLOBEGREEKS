import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import BtnLoader from "../../../Pages/Loader/BtnLoader";

const EditBlogs = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    title: "",
    content: "",
    category: "",
    tags: "",
    img: null,
  });
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);

  // Get blogs data
  useEffect(() => {
    GetBlogsDataById();
  }, []);

  const GetBlogsDataById = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/${id}`,
      );

      console.log("API RESPONSE:", res.data);
      console.log("BLOG NAME:", res.data.blog);

      setBlog({
        title: res.data.blog.title || "",
        content: res.data.blog.content || "",
        category: res.data.blog.category || "",
        tags: res.data.blog.tags || "",
        img: null,
      });
      console.log(res.data.blog);
      toast.success("This Blog Fetched Successfully!");
    } catch (error) {
      toast.error(
        "Unable to load this blog right now. Please refresh the page or try again later.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setIsSubmitting(true);
    setLoading(true);

    const formData = new FormData();
    formData.append("title", blog.title);
    formData.append("content", blog.content);
    formData.append("category", blog.category);
    formData.append("tags", blog.tags);

    if (blog.img) {
      formData.append("img", blog.img);
    }

    try {
      const res = await api.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/edit/${id}`,
        formData,
      );

      setBlog(res.data.blog);
      navigate("/admin/blogs");
    } catch (error) {
      toast.error(
        "Something went wrong while submitting your blog. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setBlog({ ...blog, img: e.target.files[0] });
    } else {
      setBlog({ ...blog, [e.target.name]: e.target.value });
    }
  };

  const GetAllCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/categories`,
      );

      setCategories(res.data.categories || []);
      console.log("Category: ", res.data.categories);
    } catch (error) {
      console.log("Error while get categories: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetAllCategories();
  }, []);

  return (
    <div className="relative mx-auto mt-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-[#252B33] bg-[#0B0F14] p-5 shadow-xl shadow-black/20 sm:p-8">
      {/* Subtle orange glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#FF6B00]/5 blur-[90px]" />

      <div className="relative">
        {/* Heading */}
        <div className="mb-7 border-b border-[#252B33] pb-5">
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
            Update Blog
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#858585]">
            Make changes to your blog and keep your content up to date.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative space-y-6">
          {/* Title */}
          <div>
            <label
              htmlFor="blog-title"
              className="mb-2 block text-sm font-medium text-[#E5E5E5]"
            >
              Title <span className="text-[#FF8C42]">*</span>
            </label>

            <input
              id="blog-title"
              type="text"
              name="title"
              value={blog?.title}
              onChange={handleChange}
              placeholder="Enter an engaging blog title"
              className="w-full rounded-xl border border-[#252B33] bg-[#070B10] px-4 py-3 text-sm text-[#F5F5F5] outline-none transition-all placeholder:text-[#666666] focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
            />
          </div>

          {/* Image */}
          <div>
            <label
              htmlFor="blog-image"
              className="mb-2 block text-sm font-medium text-[#E5E5E5]"
            >
              Cover Image <span className="text-[#FF8C42]">*</span>
            </label>

            <input
              id="blog-image"
              type="file"
              name="img"
              accept="image/*"
              onChange={handleChange}
              className="w-full cursor-pointer rounded-xl border border-[#252B33] bg-[#070B10] text-sm text-[#B3B3B3] outline-none transition-all file:mr-4 file:cursor-pointer file:border-0 file:border-r file:border-[#252B33] file:bg-[#10151C] file:px-4 file:py-3 file:font-medium file:text-[#FF8C42] hover:file:bg-[#181E27] focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
            />

            <p className="mt-2 text-xs text-[#858585]">
              Choose an image to represent your blog.
            </p>
          </div>

          {/* Content */}
          <div>
            <label
              htmlFor="blog-content"
              className="mb-2 block text-sm font-medium text-[#E5E5E5]"
            >
              Content <span className="text-[#FF8C42]">*</span>
            </label>

            <textarea
              id="blog-content"
              name="content"
              value={blog.content}
              onChange={handleChange}
              rows={7}
              placeholder="Write your blog content here..."
              className="w-full resize-y rounded-xl border border-[#252B33] bg-[#070B10] px-4 py-3 text-sm leading-7 text-[#F5F5F5] outline-none transition-all placeholder:text-[#666666] focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
            />
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="blog-category"
              className="mb-2 block text-sm font-medium text-[#E5E5E5]"
            >
              Category <span className="text-[#FF8C42]">*</span>
            </label>

            <select
              id="blog-category"
              name="category"
              value={blog.category}
              onChange={handleChange}
              className="w-full cursor-pointer appearance-none rounded-xl border border-[#252B33] bg-[#070B10] px-4 py-3 text-sm text-[#F5F5F5] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
            >
              <option value="" className="bg-[#0B0F14] text-[#858585]">
                Select a category
              </option>

              {categories
                ?.filter((cat) => cat.isActive)
                ?.map((cat, i) => (
                  <option
                    key={i}
                    value={cat?.name}
                    className="bg-[#0B0F14] text-[#F5F5F5]"
                  >
                    {cat?.name}
                  </option>
                ))}
            </select>
          </div>

          {/* Tags */}
          <div>
            <label
              htmlFor="blog-tags"
              className="mb-2 block text-sm font-medium text-[#E5E5E5]"
            >
              Tags (comma separated) <span className="text-[#FF8C42]">*</span>
            </label>

            <input
              id="blog-tags"
              type="text"
              name="tags"
              value={blog.tags}
              onChange={handleChange}
              placeholder="Technology, AI, Web Development"
              className="w-full rounded-xl border border-[#252B33] bg-[#070B10] px-4 py-3 text-sm text-[#F5F5F5] outline-none transition-all placeholder:text-[#666666] focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
            />

            <p className="mt-2 text-xs text-[#858585]">
              Separate multiple tags with commas.
            </p>
          </div>

          {/* Submit Button */}
          <div className="border-t border-[#252B33] pt-5">
            <button
              type="submit"
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#FF8C42] hover:shadow-lg hover:shadow-[#FF6B00]/15 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? <BtnLoader /> : "Update Blog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBlogs;
