import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import CatNavbar from "../Navbar/CatNavbar";
import AllBlogs from "./Blog/AllBlogs";
import NotCatFound from "./NotCatFound";
import { toast } from "react-toastify";
import MainLoader from "../Loader/MainLoader";

const Blogs = () => {
  const [selectedCat, setSelectedCat] = useState("All");
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await api.get(`${import.meta.env.VITE_BACKEND_URL}/blog`);

        setBlogs(res.data.blogs);
        console.log("All Blogs : ", res.data.blogs);
        toast.success("Successfully fetched all blogs data");
      } catch (error) {
        toast.success(
          "fetched to load all blogs data error, Page refresh and try again later.",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs =
    selectedCat === "All"
      ? blogs
      : blogs.filter((blog) => blog.category === selectedCat);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <MainLoader />
      </div>
    );
  }

  if (filteredBlogs.length === 0) {
    return (
      <div>
        <CatNavbar selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
        <NotCatFound />
      </div>
    );
  }

  return (
    <>
      <CatNavbar selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
      <AllBlogs blogs={filteredBlogs} category={selectedCat} />
    </>
  );
};

export default Blogs;
