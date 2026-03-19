import React, { useEffect, useState } from "react";
import { FaUserEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import api from "../../../utils/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loading from "../../../Pages/Loader/Loading";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`,
        );
        setUsers(res.data);
        toast.success("Fetched all users data.");
      } catch (error) {
        toast.error("Failed to load all users data, Try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loading />;

  const handleDeleteAccount = async (id) => {
    try {
      const confirmDeleteAccount = window.confirm(
        "Are you sure you want to delete this account?",
      );
      if (!confirmDeleteAccount) return;

      const res = await api.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/user/delete/${id}`,
      );
      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
      toast.success(`${res?.data?.fullname || "user"} deleted successfully`);
    } catch (error) {
      toast.error(
        `Failed to delete ${res?.data?.fullname || "user"}. Please refresh the page and try again.`,
      );
    }
  };

  return (
    <div className="w-full bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 sm:p-6">
      {/* Header - hide on mobile */}
      <div className="hidden md:grid grid-cols-3 font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 pb-3 mb-4">
        <span>Name</span>
        <span>Email</span>
        <span className="text-right">Actions</span>
      </div>

      {/* Admin List */}
      {users
        .filter((user) => user.isAdmin)
        .map((user) => (
          <div
            key={user._id}
            className="
      flex flex-col md:grid md:grid-cols-3
      gap-3 md:gap-0
      py-4 px-3
      border-b border-yellow-300 dark:border-yellow-700
      bg-yellow-50 dark:bg-yellow-900/20
      border-l-4 border-yellow-400
      hover:bg-yellow-100 dark:hover:bg-yellow-900/40
      transition
      rounded-sm
      "
          >
            {/* Name */}
            <span className="text-gray-900 dark:text-gray-100 font-semibold flex items-center gap-2">
              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400">
                Name:
              </span>

              {user.fullname}

              {/* Admin Badge */}
              <span className="text-xs bg-yellow-400 text-white px-2 py-0.5 rounded">
                ADMIN
              </span>
            </span>

            {/* Email */}
            <span className="text-gray-700 dark:text-gray-300 text-sm break-all">
              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400">
                Email:
              </span>{" "}
              {user.email}
            </span>

            {/* Right side placeholder */}
            <div className="hidden md:block text-right text-yellow-600 dark:text-yellow-400 font-medium">
              Admin Account
            </div>
          </div>
        ))}

      <br />
      <br />

      {/* Users List */}
      {[...users]
        .filter((user) => user.isAdmin === false)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((user) => (
          <div
            key={user._id}
            className="
          flex flex-col md:grid md:grid-cols-3
          gap-3 md:gap-0
          py-4 border-b border-gray-200 dark:border-gray-700
          hover:bg-gray-50 dark:hover:bg-gray-700
          transition
          "
          >
            {/* Name */}
            <span className="text-gray-800 dark:text-gray-200 font-medium">
              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400">
                Name:
              </span>{" "}
              {user.fullname}
            </span>

            {/* Email */}
            <span className="text-gray-600 dark:text-gray-300 text-sm break-all">
              <span className="md:hidden font-semibold text-gray-500 dark:text-gray-400">
                Email:
              </span>{" "}
              {user.email}
            </span>

            {/* Buttons */}
            <div className="flex md:justify-end gap-2 flex-wrap">
              <button
                className="px-3 py-1 cursor-pointer flex items-center gap-1 text-sm rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
                onClick={() => {
                  navigate(`/admin/users/${user._id}`);
                }}
              >
                <FaUserEdit /> Edit
              </button>

              <button
                className="px-3 py-1 cursor-pointer flex items-center gap-1 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                onClick={() => handleDeleteAccount(user._id)}
              >
                <MdDeleteForever /> Delete
              </button>
            </div>
          </div>
        ))}

      {users.length === 0 && (
        <div className="text-center text-gray-500 dark:text-gray-400 py-6">
          No users found.
        </div>
      )}
    </div>
  );
};

export default Users;
