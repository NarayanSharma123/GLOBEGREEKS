import React, { useState, useEffect, useRef } from "react";
import TopSection from "./TopSection";
import TopBlogs from "./TopBlogs";
import NewBlogs from "./NewBlogs";
import PopularTags from "./PopularTags";
import Faqs from "./Faqs";
import PopulerBlogs from "./PopulerBlogs";
import FeaturedSection from "./FeaturedSection";
import { toast } from "react-toastify";
import api from "../../utils/api";
import AboutGlobeGreeks from "./AboutGlobeGreeks";
import ExploreCategories from "./ExploreCategories";
import MainLoader from "../Loader/MainLoader";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [tags, setTags] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const latestRef = useRef(null);

  // Get Blogs Data
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const res = await api.get(`${import.meta.env.VITE_BACKEND_URL}/blog`);

        setBlogs(res.data.blogs);
        toast.success("Successfully Fetched Blogs Data.");
      } catch (error) {
        toast.error("Failed to load Blogs Data, page refresh and try again");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Get Popular Tags
  useEffect(() => {
    const fetchPopularTags = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/popular-tags`,
        );

        setTags(res.data.tags);
      } catch (error) {
        console.log(
          "Failed to load popularTags Data, page refresh and try again",
          error,
        );
      } finally {
        setLoading(false);
      }
    };
    fetchPopularTags();
  }, []);

  // Get Category Count
  useEffect(() => {
    const fetchCategoryCount = async () => {
      setLoading(true);

      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/category-count`,
        );

        setCategoryCounts(res.data.categoryCount);
      } catch (error) {
        console.log(
          "Failed to load Category Count Data, page refresh and try again",
          error,
        );
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryCount();
  }, []);

  const formatCount = (count) => {
    if (count >= 1_000_000_000_000) {
      return `${(count / 1_000_000_000_000).toFixed(1).replace(/\.0$/, "")}T`;
    }

    if (count >= 1_000_000_000) {
      return `${(count / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
    }

    if (count >= 1_000_000) {
      return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    }

    if (count >= 1_000) {
      return `${(count / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
    }

    return count;
  };

  const handleLike = async (e, blogId) => {
    e.preventDefault();
    e.stopPropagation();

    const previousState = [...blogs];

    const updatedBlogs = blogs.map((blog) =>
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

    setBlogs(updatedBlogs);

    try {
      await api.post(`${import.meta.env.VITE_BACKEND_URL}/blog/${blogId}/like`);
    } catch (error) {
      toast.error("Something went wrong, try again later.");
      setBlogs(previousState);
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

  if (loading) {
    return <MainLoader />;
  }

  return (
    <>
      {" "}
      <TopSection
        scrollToLatest={() =>
          latestRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />
      <div className="w-full flex min-h-screen h-auto border justify-between">
        <div className="w-[68%] border">
          <FeaturedSection featuredBlogs={blogs} />
          <div ref={latestRef}>
            <NewBlogs
              handleLike={handleLike}
              formatCount={formatCount}
              handleShare={handleShare}
              newBlogs={blogs}
            />
          </div>

          <PopulerBlogs
            handleLike={handleLike}
            formatCount={formatCount}
            handleShare={handleShare}
            populerBlogs={blogs}
          />
          <Faqs />
        </div>
        <div className="w-[30%] h-auto min-h-screen flex flex-col gap-10">
          <TopBlogs trendingBlogs={blogs} formatCount={formatCount} />
          <ExploreCategories categoryCounts={categoryCounts} />
          <PopularTags tags={tags} />
          <AboutGlobeGreeks />
        </div>
      </div>
    </>
  );
};

export default Home;
