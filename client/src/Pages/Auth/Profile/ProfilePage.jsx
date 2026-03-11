import React, { useState, useEffect } from "react";
import AdContainer from "../../Ads/AdContainer";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../utils/api.js";
import { toast } from "react-toastify";
import Loading from "../../Loader/Loading.jsx";

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const handleEditToggle = async () => {
    if (isEditing) {
      try {
        await api.put(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/profile/edit`,
          user,
        );
      } catch (error) {
        toast.error("Failed to update profile. Please try again.");
      }
    }
    setIsEditing(!isEditing);
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/profile`,
        );
        setUser(res.data);
        toast.success("Successfully fetch your profile data.");
      } catch (error) {
        toast.error("Failed to load profile data. Please try again.");
      }
    };
    fetchUserData();
  }, []);

  const logout = () => {
    localStorage.removeItem("jwt");
    window.location.href = "/user/login";
  };
  // delete account
  const deleteAccount = async () => {
    try {
      const confirmDeleteAccount = window.confirm(
        "Are you sure you want to delete your account?",
      );
      if (!confirmDeleteAccount) return;

      await api.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/delete-account`,
      );
      setUser(null);
      localStorage.removeItem("jwt");
      toast.success("Your account has been deleted successfully.");
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    } catch (error) {
      toast.error("Failed to delete your account. Please try again.");
    }
  };

  if (loading)
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <Loading />
      </div>
    );
  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-37 dark:bg-[#0F172A]">
      <div className="w-full max-w-2xl bg-white dark:bg-[#1E293B] shadow-lg rounded-2xl p-8 border dark:border-gray-700">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            Profile Settings
          </h2>

          <button
            onClick={handleEditToggle}
            className={`px-4 py-2 rounded-lg cursor-pointer text-white transition ${
              isEditing
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isEditing ? "Save Changes" : "Edit Profile"}
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullname"
              value={user.fullname || ""}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-100 dark:bg-[#0F172A] dark:text-white dark:border-gray-600 dark:disabled:bg-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={user.email || ""}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-100 dark:bg-[#0F172A] dark:text-white dark:border-gray-600 dark:disabled:bg-gray-700"
            />
          </div>
        </div>

        <div className="my-8 border-t dark:border-gray-700"></div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            className="px-4 py-2 cursor-pointer bg-gray-800 text-white rounded-lg hover:bg-black transition dark:bg-gray-700 dark:hover:bg-gray-600"
            onClick={logout}
          >
            Logout
          </button>

          <button
            className="px-4 cursor-pointer py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition dark:bg-red-500 dark:hover:bg-red-600"
            onClick={deleteAccount}
          >
            Delete Account
          </button>
        </div>
      </div>

      <div className="mt-11 w-full">
        <AdContainer />
      </div>
    </div>
  );
};

export default ProfilePage;
