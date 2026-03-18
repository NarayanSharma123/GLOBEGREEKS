import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import api from "../../utils/api";
import { FaEye, FaArrowRight, FaHeart } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";
import AdContainer from "../Ads/AdContainer";
import NotCatFound from "../Blogs/NotCatFound";
import Loader from "react-js-loader";
import { toast } from "react-toastify";
import Loading2 from "../Loader/Loading2";

const SearchPage = () => {
  const location = useLocation();
  const [blogList, setBlogList] = useState([]);
  const [loading, setLoading] = useState(false);

  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  const query = new URLSearchParams(location.search).get("query");

  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/search?query=${encodeURIComponent(query)}`,
        );
        setBlogList(res.data);
      } catch (error) {
        toast.error("Failed to load search data, refresh page and try again.");
        setBlogList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query]);

  const handleLike = async (e, blogId) => {
    e.preventDefault();
    e.stopPropagation();

    const previousState = [...blogList];

    const updatedBlogs = blogList.map((blog) =>
      blog._id === blogId
        ? {
            ...blog,
            likesCount: blog.isLiked
              ? blog.likesCount - 1
              : blog.likesCount + 1,
            isLiked: !blog.isLiked,
          }
        : blog,
    );

    setBlogList(updatedBlogs);

    try {
      await api.post(`${import.meta.env.VITE_BACKEND_URL}/blog/${blogId}/like`);
    } catch (error) {
      toast.error("Something went wrong, try again later.");
      setBlogList(previousState);
    }
  };

  const handleShare = async (e, blog) => {
    e.preventDefault();
    e.stopPropagation();

    const url = `${window.location.origin}/blogs/${blog.slug}`;

    try {
      await navigator.clipboard.writeText(url);

      if (navigator.share) {
        await navigator.share({
          title: blog.title,
          text: blog.content.substring(0, 80),
          url: url,
        });
      } else {
        toast.success("Link copied to clipboard!");
      }
    } catch (error) {
      toast.error("Something went wrong, try again later.");
    }
  };

  return (
    <div className="w-full pt-32 pb-16 bg-[#FFC0C7] dark:bg-[#3B1F24]">
      <div className="flex justify-center mb-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-200">
          Search Results for "{query}"
        </h1>
      </div>

      {loading && (
        <div className="text-center text-gray-700 font-medium">
          <Loading2 />
        </div>
      )}

      {!loading && blogList.length === 0 && (
        <div className="text-center text-gray-700 font-medium">
          <NotCatFound />
        </div>
      )}

      <div className="w-full flex flex-col sm:flex-row flex-wrap sm:justify-evenly gap-7 items-center">
        {blogList.map((blog, idx) => (
          <React.Fragment key={blog._id}>
            <Link
              to={
                isLoggedIn && blog?.slug ? `/blogs/${blog.slug}` : "/user/login"
              }
            >
              <div className="sm:w-[300px] w-[270px] md:w-[350px] mb-2 bg-white dark:bg-[#1E293B] rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
                <div className="w-full overflow-hidden relative">
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="w-full h-auto max-h-60 object-contain hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center text-[11px] text-gray-900 dark:text-gray-100">
                    <span className="bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 px-2 py-1 rounded-md font-medium">
                      {blog.category}
                    </span>
                    <span>
                      {new Date(blog.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-semibold text-gray-900 dark:text-gray-200 leading-snug">
                    {blog.title}
                  </h2>

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {blog.content}
                  </p>

                  <div className="mt-4 flex flex-col text-[15px] text-gray-500 dark:text-gray-300">
                    <div className="flex w-full justify-between">
                      <span className="flex items-center gap-1">
                        <FaEye /> {blog.viewsCount}
                      </span>

                      <span
                        className="flex items-center gap-1 cursor-pointer"
                        onClick={(e) => handleLike(e, blog._id)}
                      >
                        <FaHeart
                          className={
                            blog.isLiked ? "text-red-500" : "text-gray-400"
                          }
                        />
                        {blog.likesCount}
                      </span>

                      <span
                        className="flex items-center gap-1 cursor-pointer"
                        onClick={(e) => handleShare(e, blog)}
                      >
                        <FaShareNodes />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {(idx + 1) % 12 === 0 && <AdContainer />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
