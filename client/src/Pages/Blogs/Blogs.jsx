import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import CatNavbar from "../Navbar/CatNavbar";
import AllBlogs from "./Blog/AllBlogs";
import NotCatFound from "./NotCatFound";
import Loader from "react-js-loader";
import { toast } from "react-toastify";
import Loading2 from "../Loader/Loading2";

const Blogs = () => {
  const [selectedCat, setSelectedCat] = useState("All");
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await api.get(`${import.meta.env.VITE_BACKEND_URL}/blog`);

        setBlogs(res.data.allBlogs);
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
        <CatNavbar selectedCat={selectedCat} setSelectedCat={setSelectedCat} />

        <div className="flex flex-1 w-full h-screen justify-center bg-[#FFC0C7] dark:bg-[#3B1F24] items-center">
          <Loading2 />
        </div>
      </div>
    );
  }

  if (filteredBlogs.length === 0) {
    return (
      <div className="mt-22">
        <CatNavbar selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
        <NotCatFound />
      </div>
    );
  }

  return (
    <div className="mt-35">
      <CatNavbar selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
      <AllBlogs blogs={filteredBlogs} category={selectedCat} />
    </div>
  );
};

export default Blogs;
