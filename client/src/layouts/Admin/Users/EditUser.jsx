import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../utils/api";
import { toast } from "react-toastify";
import BtnLoader from "../../../Pages/Loader/BtnLoader";

const EditUser = () => {
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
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
          setUsername(selectedUser.username);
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
          username,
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
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 mt-6 sm:mt-10 mb-10">
      <div className="overflow-hidden rounded-2xl border border-[#303030] bg-[#101010] shadow-xl shadow-black/20">
        {/* HEADER */}
        <div className="flex items-center gap-3 border-b border-[#303030] bg-[#151515] px-5 py-5 sm:px-7">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-[#FF8C42]">
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8zm12 10v-2a4 4 0 00-3-3.87m-1-11.13a4 4 0 010 7.75"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#F5F5F5]">
              Update User
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#858585]">
              Manage member account information
            </p>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-7">
          {/* FULL NAME */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#E5E5E5]">
              Full Name
            </label>

            <input
              type="text"
              name="fullname"
              onChange={(e) => setFullname(e.target.value)}
              value={fullname || ""}
              required
              placeholder="Enter full name"
              className="w-full rounded-xl border border-[#383838] bg-[#181818] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#666666] outline-none transition-all duration-200 hover:border-[#454545] focus:border-[#FF8C42] focus:ring-2 focus:ring-[#FF8C42]/15"
            />
          </div>

          {/* USERNAME */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#E5E5E5]">
              Username
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#FF8C42]">
                @
              </span>

              <input
                type="text"
                name="username"
                onChange={(e) => setUsername(e.target.value)}
                value={username || ""}
                required
                placeholder="Enter username"
                className="w-full rounded-xl border border-[#383838] bg-[#181818] py-3 pl-9 pr-4 text-sm text-[#F5F5F5] placeholder:text-[#666666] outline-none transition-all duration-200 hover:border-[#454545] focus:border-[#FF8C42] focus:ring-2 focus:ring-[#FF8C42]/15"
              />
            </div>
          </div>

          {/* DIVIDER */}
          <div className="border-t border-[#303030] pt-5">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full sm:w-auto min-w-[150px] items-center justify-center gap-2 rounded-xl bg-[#FF8C42] px-6 py-3 text-sm font-semibold text-[#121212] transition-all duration-200 hover:bg-[#FF6B00] hover:shadow-lg hover:shadow-[#FF6B00]/10 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? <BtnLoader /> : "Update User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;
