import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../utils/api";
import { toast } from "react-toastify";
import Loading3 from "../../../Pages/Loader/Loading3";

const EditUser = () => {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [user, setUser] = useState({});

  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`,
        );

        const selectedUser = res.data.find((user) => user._id === id);
        if (selectedUser) {
          setFullname(selectedUser.fullname);
          setEmail(selectedUser.email);
        }
        toast.success(
          `Successfully fetched data of ${res?.data?.fullname || "user"}`,
        );
      } catch (error) {
        toast.error(
          `Failed to load ${res?.data?.fullname || "user"} data. Please try again.`,
        );
      }
    };
    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoading(true);

    try {
      const res = await api.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/user/edit/${id}`,
        {
          fullname,
          email,
        },
      );
      setUser(res.data.user);
      navigate("/admin/users");
      toast.success(`${res?.data?.fullname || "User"} updated successfully`);
    } catch (error) {
      toast.error(
        `Unable to update ${res?.data?.fullname || "user"} data right now. Please try again.`,
      );
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-900 shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        Update User
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
            Full Name
          </label>
          <input
            type="text"
            name="fullname"
            onChange={(e) => setFullname(e.target.value)}
            value={fullname || ""}
            required
            className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded
          bg-white dark:bg-gray-800
          text-gray-900 dark:text-gray-100
          focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            type="email"
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email || ""}
            required
            className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded
          bg-white dark:bg-gray-800
          text-gray-900 dark:text-gray-100
          focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? <Loading3 /> : "Update User"}
        </button>
      </form>
    </div>
  );
};

export default EditUser;
