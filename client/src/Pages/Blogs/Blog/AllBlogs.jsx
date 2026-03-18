import React, { useState, useEffect } from "react";
import api from "../../../utils/api";
import { FaEye, FaArrowRight, FaHeart } from "react-icons/fa";
import { FaShareNodes } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import AdContainer from "../../Ads/AdContainer";
import { toast } from "react-toastify";

const AllBlogs = ({ blogs, category }) => {
  const [blogList, setBlogList] = useState([]);
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("jwt"));

  useEffect(() => {
    setBlogList(blogs);
  }, [blogs]);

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
      // copy link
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
    <div className="w-full pt-12 pb-16 bg-[#FFC0C7] dark:bg-[#3B1F24]">
      {/* Section Title */}
      <div className="flex justify-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-200">
          <span className="capitalize">{category}</span>
          <span className="ml-3 text-gray-500 dark:text-gray-300 text-lg font-medium">
            ({blogList?.length || 0})
          </span>
        </h1>
      </div>

      <div className="w-full flex flex-col sm:flex-row flex-wrap sm:justify-evenly gap-7 items-center">
        {blogList.map((blog, idx) => (
          <React.Fragment key={blog._id}>
            <div className="sm:w-[300px] w-[270px] md:w-[350px] mb-2 bg-white dark:bg-[#1E293B] rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
              {/* Image */}
              <div className="sm:w-[300px] w-[270px] md:w-[350px] mb-2 bg-white dark:bg-[#1E293B] rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
                {/* Image */}
                <div className="w-full">
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="w-full h-auto max-h-60 object-contain transition duration-300"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                {" "}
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
                <p
                  className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                ></p>
                {/* Stats */}
                <div className="mt-4 flex flex-col text-[15px] text-gray-500 dark:text-gray-300">
                  <div className="flex w-full justify-between">
                    {/* Views */}
                    <span className="flex items-center gap-1">
                      <FaEye /> {blog.viewsCount}
                    </span>

                    {/* Like */}
                    <span
                      className="flex items-center gap-1 cursor-pointer"
                      onClick={(e) => {
                        if (isLoggedIn) {
                          handleLike(e, blog._id);
                        } else {
                          navigate("/user/login");
                        }
                      }}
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

                  <Link
                    to={
                      isLoggedIn && blog?.slug
                        ? `/blogs/${blog.slug}`
                        : "/user/login"
                    }
                  >
                    <button
                      className="text-blue-600 hover:text-blue-800 
dark:text-blue-400 dark:hover:text-blue-300 
cursor-pointer font-medium flex items-center gap-1 group justify-start w-full mt-2"
                    >
                      Read Now
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        <FaArrowRight />
                      </span>
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {(idx + 1) % 12 === 0 && <AdContainer />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default AllBlogs;
