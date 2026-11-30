import React, { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import { FaNoteSticky } from "react-icons/fa6";
import { MdLogout } from "react-icons/md";
import { FiChevronRight } from "react-icons/fi";
import Profile from "./Profile/Profile";
import MyBlogs from "./My Blogs/MyBlogs";
import api from "../../utils/api";
import { toast } from "react-toastify";
import MainLoader from "../Loader/MainLoader";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const [activeTab, setActiveTab] = useState("Profile");

  const [user, setUser] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [blogsCount, setBlogsCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Fetch profile data
  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/profile`,
        );
        setUser(res.data);
        console.log("Profile Data:--", res.data);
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

        setBlogs(res.data.blogs);
        setBlogsCount(res.data.count);
        console.log("Account blogs count: ", res.data.count);
      } catch (error) {
        console.log("Fetch Blogs data by user error: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogsDataByUser();
  }, [user?._id]);

  // Delete Blog by user
  const handleDeleteBlogByUser = async (id) => {
    try {
      console.log("Deleted blog id: ", id);
      setLoading(true);

      const confirmDeleteBlog = window.confirm(
        "Are you sure you want to delete this blog?",
      );
      if (!confirmDeleteBlog) return;

      await api.delete(
        `${import.meta.env.VITE_BACKEND_URL}/blog/user/delete/${id}`,
      );

      setBlogs((prevBlog) => prevBlog.filter((blog) => blog._id !== id));
      toast.success("This blog deleted successfully!");
    } catch (error) {
      console.log("Delete Blog by user error: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async (e, blog) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      // copy link
      const url = `${window.location.origin}/blogs/${blog.slug}`;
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

  if (loading) {
    return <MainLoader />;
  }

  const sideBarLinks = [
    { icon: FaUser, name: "Profile" },
    { icon: FaNoteSticky, name: "My Blogs" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#121212] px-4 py-6 text-[#F5F5F5] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-5 lg:flex-row lg:items-start lg:gap-6">
        {/* Sidebar - Desktop par Fixed/Sticky kiya hai */}
        <aside className="relative w-full shrink-0 overflow-hidden rounded-2xl border border-[#303030] bg-[#0B0F12] p-3 lg:sticky lg:top-[100px] lg:h-[calc(100vh-130px)] lg:w-[260px]">
          {/* Sidebar Heading */}
          <div className="border-b border-[#303030] px-4 py-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#858585]">
              Account Menu
            </h2>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex flex-col gap-1.5 py-4">
            {sideBarLinks.map(({ icon: Icon, name }) => {
              const isActive = activeTab === name;

              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActiveTab(name)}
                  className={`group relative flex w-full cursor-pointer items-center justify-between overflow-hidden rounded-xl px-4 py-3.5 text-left transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#FF6B00]/20 to-[#FF6B00]/5 text-[#FF8C42]"
                      : "text-[#B3B3B3] hover:bg-[#1E1E1E] hover:text-[#F5F5F5]"
                  }`}
                >
                  {/* Active Orange Indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 top-0 w-1 rounded-r-full bg-[#FF6B00]" />
                  )}

                  <span className="flex items-center gap-3">
                    <Icon
                      className={`text-lg transition-colors ${
                        isActive
                          ? "text-[#FF6B00]"
                          : "text-[#858585] group-hover:text-[#FF8C42]"
                      }`}
                    />
                    <span className="text-sm font-medium">{name}</span>
                  </span>

                  <FiChevronRight
                    className={`text-base transition-all ${
                      isActive
                        ? "translate-x-0.5 text-[#FF6B00]"
                        : "text-[#858585] group-hover:translate-x-0.5 group-hover:text-[#FF8C42]"
                    }`}
                  />
                </button>
              );
            })}

            {/* Divider */}
            <div className="my-2 border-t border-[#303030]" />

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="group lg:flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 text-[#B3B3B3] transition-all duration-200 hover:bg-red-500/10 hover:text-red-400 hidden"
            >
              <MdLogout className="text-xl text-[#858585] transition-colors group-hover:text-red-400" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </nav>

          {/* Sidebar Bottom Decoration */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 overflow-hidden opacity-70">
            <div className="absolute -bottom-16 -left-8 h-28 w-[130%] rotate-[-8deg] rounded-[50%] border-t border-[#FF6B00]/60" />
          </div>
        </aside>

        {/* Right Side Content */}
        <div className="flex-1 min-w-0">
          {activeTab === "Profile" ? (
            <Profile
              user={user}
              userBlogs={blogs}
              blogsCount={blogsCount}
              handleDeleteBlogByUser={handleDeleteBlogByUser}
            />
          ) : (
            <MyBlogs
              blogs={blogs}
              handleShare={handleShare}
              handleDeleteBlogByUser={handleDeleteBlogByUser}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
