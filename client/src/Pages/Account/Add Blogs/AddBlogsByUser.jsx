import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import BtnLoader from "../../Loader/BtnLoader";

const AddBlogsByUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [blog, setBlog] = useState({
    title: "",
    content: "",
    category: "",
    tags: "",
    img: null,
  });
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [category, setCategory] = useState([]);

  const [user, setUser] = useState([]);

  // Fetch profile data
  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/profile`,
        );
        setUser(res.data);
        toast.success("Successfully fetch your profile data.");
      } catch (error) {
        console.log("Profile error:--", error);
        toast.error("Failed to load profile data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  // Fetch blogs data
  useEffect(() => {
    const fetchBlogsDataByUser = async () => {
      try {
        setLoading(true);
        if (!user?._id) return;

        console.log("User id: ", user._id);
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/user/${user._id}`,
        );

        const selectedBlog = res.data.blogs.find((blog) => blog._id === id);
        setBlog({
          title: selectedBlog?.title || "",
          content: selectedBlog?.content || "",
          category: selectedBlog?.category || "",
          tags: selectedBlog?.tags ? selectedBlog?.tags.join(", ") : "",
          img: null,
        });
      } catch (error) {
        console.log("Fetch Blogs data by user error: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogsDataByUser();
  }, [user?._id]);

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setBlog({ ...blog, img: e.target.files[0] });
    } else {
      setBlog({ ...blog, [e.target.name]: e.target.value });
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
      let res;

      if (isEditing) {
        res = await api.put(
          `${import.meta.env.VITE_BACKEND_URL}/blog/user/edit/${id}`,
          formData,
        );
        toast.success("Blog updated successfully!");
      } else {
        res = await api.post(
          `${import.meta.env.VITE_BACKEND_URL}/blog/user/add`,
          formData,
        );
        toast.success("Blog added successfully!");
      }

      setBlog({
        title: "",
        content: "",
        category: "",
        tags: "",
        img: null,
      });

      navigate("/profile");
    } catch (error) {
      toast.error(
        "Something went wrong while submitting your blog. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  // Fetch all categories
  useEffect(() => {
    const GetAllCategory = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/categories/all`,
        );

        setCategory(res.data.categories);
        toast.success("Successfully get all category.");
        console.log("All cat: ", res.data.categories);
      } catch (error) {
        console.log("Category fetching error: ", error);
      }
    };

    GetAllCategory();
  }, []);

  return (
    <div className="relative mx-auto mt-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-[#252B33] bg-[#0B0F14] p-5 shadow-xl shadow-black/20 sm:p-8">
      {/* Subtle orange glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#FF6B00]/5 blur-[90px]" />

      <div className="relative">
        {/* Heading */}
        <div className="mb-7 border-b border-[#252B33] pb-5">
          <h2 className="text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
            {isEditing ? "Update Blog" : "Add Blog"}
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#858585]">
            {isEditing
              ? "Make changes to your blog and keep your content up to date."
              : "Share your ideas, knowledge, and stories with the world."}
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
              value={blog.title}
              onChange={handleChange}
              placeholder="Enter an engaging blog title"
              required={!isEditing}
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
              required={!isEditing}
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
              required={!isEditing}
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
              required={!isEditing}
              className="w-full cursor-pointer appearance-none rounded-xl border border-[#252B33] bg-[#070B10] px-4 py-3 text-sm text-[#F5F5F5] outline-none transition-all focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/15"
            >
              <option value="" className="bg-[#0B0F14] text-[#858585]">
                Select a category
              </option>

              {category
                ?.filter((cat) => cat?.isActive === true)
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
              required={!isEditing}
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
              disabled={isSubmitting}
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#FF8C42] hover:shadow-lg hover:shadow-[#FF6B00]/15 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? (
                <BtnLoader />
              ) : isEditing ? (
                "Update Blog"
              ) : (
                "Publish Blog"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBlogsByUser;
