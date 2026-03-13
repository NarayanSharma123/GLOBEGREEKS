import React, { useEffect, useState } from "react";
import api from "../../../utils/api";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loading3 from "../../../Pages/Loader/Loading3";

const AddBlogs = () => {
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

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/all`,
        );

        const selectedBlog = res.data.blogs.find((item) => item._id === id);

        if (selectedBlog) {
          setBlog({
            title: selectedBlog.title || "",
            content: selectedBlog.content || "",
            category: selectedBlog.category || "",
            tags: selectedBlog.tags ? selectedBlog.tags.join(", ") : "",
            img: null,
          });
        }
      } catch (error) {
        toast.error(
          "Unable to load blogs right now. Please refresh the page or try again later.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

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
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/edit/${id}`,
          formData,
        );
        toast.success("Blog updated successfully!");
      } else {
        res = await api.post(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/add`,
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

  const menus = [
    // Core Tech
    { name: "Technology" },
    { name: "Artificial Intelligence" },
    { name: "Machine Learning" },
    { name: "Deep Learning" },
    { name: "Generative AI" },
    { name: "Robotics Engineering" },
    { name: "Automation Technology" },
    { name: "Future Technology" },
    { name: "Startup Ecosystem" },
    { name: "Internet Technology" },
    { name: "Software Development" },
    { name: "Computer Hardware" },
    { name: "Cyber Security" },
    { name: "Cybersecurity Threats" },
    { name: "Data Privacy" },
    { name: "Cloud Computing" },
    { name: "Data Science" },
    { name: "Data Analytics" },
    { name: "Technology Innovation" },
    { name: "Technology Research" },
    { name: "Technology Trends" },
    { name: "Technology Updates" },

    // Web Development
    { name: "Web Development" },
    { name: "Frontend Development" },
    { name: "Backend Development" },
    { name: "Full Stack Development" },
    { name: "API Development" },
    { name: "UI UX Design" },
    { name: "Debugging Techniques" },
    { name: "Developer Tools" },

    // Coding Languages
    { name: "HTML Programming" },
    { name: "CSS Styling" },
    { name: "JavaScript Programming" },
    { name: "TypeScript Programming" },
    { name: "Python Programming" },
    { name: "Java Programming" },
    { name: "C Programming" },

    // Libraries / Frameworks
    { name: "React.js Library" },
    { name: "Next.js Framework" },
    { name: "Node.js Runtime" },
    { name: "Express.js Framework" },

    // Python Frameworks / Libraries
    { name: "Django Framework" },
    { name: "Flask Framework" },
    { name: "FastAPI Framework" },
    { name: "NumPy Library" },
    { name: "Pandas Library" },
    { name: "TensorFlow Library" },
    { name: "PyTorch Library" },
    { name: "OpenCV Computer Vision" },
    { name: "Scikit Learn Library" },
    { name: "Matplotlib Visualization" },

    // Other Tech Areas
    { name: "Open Source Software" },
    { name: "Linux Operating System" },
    { name: "Database Systems" },
    { name: "MongoDB Database" },
    { name: "SQL Database" },
    { name: "Developer Tips" },

    { name: "Other" },
  ];
  // if (loading) return <Loading3 />;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 dark:bg-slate-800">
      <h2 className="text-2xl font-bold mb-6 dark:text-gray-100">
        {isEditing ? "Update Blog" : "Add Blog"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium dark:text-gray-200">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={blog.title}
            onChange={handleChange}
            required={!isEditing}
            className="w-full border p-2 rounded dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium dark:text-gray-200">
            Image
          </label>
          <input
            type="file"
            name="img"
            onChange={handleChange}
            required={!isEditing}
            className="w-full border p-2 rounded dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium dark:text-gray-200">
            Content
          </label>
          <textarea
            name="content"
            value={blog.content}
            onChange={handleChange}
            rows="5"
            required={!isEditing}
            className="w-full mt-3 border p-2 rounded dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
          ></textarea>
        </div>

        <div>
          <label className="block mb-1 font-medium dark:text-gray-200">
            Category
          </label>
          <select
            name="category"
            value={blog.category}
            onChange={handleChange}
            required={!isEditing}
            className="w-full border p-2 rounded dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
          >
            <option value="">Select Category</option>
            {menus.map((menu, i) => (
              <option key={i} value={menu.name}>
                {menu.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium dark:text-gray-200">
            Tags (comma separated)
          </label>
          <input
            type="text"
            name="tags"
            value={blog.tags}
            onChange={handleChange}
            required={!isEditing}
            className="w-full border p-2 rounded dark:bg-slate-900 dark:border-gray-600 dark:text-gray-100"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? <Loading3 /> : isEditing ? "Update Blog" : "Add Blog"}
        </button>
      </form>
    </div>
  );
};

export default AddBlogs;
