import React, { useEffect, useState } from "react";
import { FaUserEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import api from "../../../utils/api";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import MainLoader from "../../../Pages/Loader/MainLoader";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [sortSelected, setSortSelected] = useState("newest");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // Fetch user data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`,
        );
        setUsers(res.data);

        if (res.data.length > 0) {
          toast.success("Users loaded successfully!");
        } else {
          toast.info("No users available at the moment.");
        }
      } catch (error) {
        toast.error("Failed to load all users data, Try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setSearchResults(null);
      return;
    }

    const searchUserByAdmin = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/search?q=${encodeURIComponent(search.trim())}`,
        );

        setSearchResults(res.data.user);
      } catch (error) {
        toast.error("Failed to load search data, refresh page and try again.");

        setSearchResults([]);
      }
    };

    searchUserByAdmin();
  }, [search]);

  // Handle delete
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
        `Failed to delete ${error?.response?.data?.fullname || "user"}. Please refresh the page and try again.`,
      );
    }
  };

  const handleSortingUser = () => {
    const usersCopy = [...(searchResults ?? users)];

    // newest
    if (sortSelected === "newest") {
      return usersCopy?.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );
    }

    // Oldest
    if (sortSelected === "oldest") {
      return usersCopy?.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      );
    }

    // Name (A-Z)
    if (sortSelected === "ascending") {
      return usersCopy?.sort((a, b) =>
        (a?.fullname || "").localeCompare(b?.fullname || ""),
      );
    }

    // Name (Z-A)
    if (sortSelected === "descending") {
      return usersCopy?.sort((a, b) =>
        (b?.fullname || "").localeCompare(a?.fullname || ""),
      );
    }

    return usersCopy;
  };

  if (loading) return <MainLoader />;

  return (
    <div className="w-full space-y-8">
      {/* ADMIN ACCOUNTS */}
      <section className="overflow-hidden rounded-2xl border border-[#303030] bg-[#101010] shadow-xl shadow-black/20">
        {/* SECTION HEADER */}
        <div className="flex flex-col gap-3 border-b border-[#303030] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10 text-[#FF8A35]">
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
                  d="M12 15a3 3 0 100-6 3 3 0 000 6z"
                />
                <path
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06-1.6 2.77-.08-.02a1.65 1.65 0 00-1.74.67l-.04.07h-3.2l-.04-.07a1.65 1.65 0 00-1.74-.67l-.08.02-1.6-2.77.06-.06A1.65 1.65 0 0010 15l-.08-.04v-3.2L10 11.7a1.65 1.65 0 00-.33-1.82l-.06-.06 1.6-2.77.08.02a1.65 1.65 0 001.74-.67l.04-.07h3.2l.04.07a1.65 1.65 0 001.74.67l.08-.02 1.6 2.77-.06.06A1.65 1.65 0 0019.4 11l.08.04v3.2l-.08.76z"
                />
              </svg>
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-bold tracking-tight text-white">
                Administrator Accounts
              </h3>
              <p className="mt-1 text-xs text-[#858585]">
                Manage your website administrators
              </p>
            </div>
          </div>

          <span className="w-fit shrink-0 rounded-full border border-[#FF6B00]/20 bg-[#FF6B00]/10 px-3 py-1.5 text-xs font-semibold text-[#FF8A35]">
            Admin Access
          </span>
        </div>

        {/* ADMIN TABLE HEADER */}
        <div className="hidden grid-cols-[1.1fr_1fr_1.5fr_1fr_130px] gap-4 border-b border-[#303030] bg-[#151515] px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#777777] xl:grid">
          <span>Member</span>
          <span>Username</span>
          <span>Email Address</span>
          <span>Joined Date</span>
          <span className="text-right">Account Type</span>
        </div>

        {/* ADMIN LIST */}
        <div className="divide-y divide-[#292929]">
          {users
            .filter((user) => user.isAdmin)
            .map((user, index) => (
              <div
                key={user._id}
                className="grid grid-cols-1 gap-4 px-4 py-5 transition hover:bg-[#181818] sm:px-6 xl:grid-cols-[1.1fr_1fr_1.5fr_1fr_130px] xl:items-center xl:gap-4"
              >
                {/* MEMBER */}
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/10 text-sm font-bold text-[#FF8A35]">
                    {user.fullname?.charAt(0)?.toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.fullname}
                    </p>
                    <p className="mt-1 text-[11px] text-[#777777]">
                      Administrator #{index + 1}
                    </p>
                  </div>
                </div>

                {/* USERNAME */}
                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#777777] xl:hidden">
                    Username
                  </p>
                  <p className="break-all text-sm text-[#B3B3B3]">
                    @{user.username}
                  </p>
                </div>

                {/* EMAIL */}
                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#777777] xl:hidden">
                    Email Address
                  </p>
                  <p className="break-all text-sm text-[#B3B3B3]">
                    {user.email}
                  </p>
                </div>

                {/* JOINED DATE */}
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#777777] xl:hidden">
                    Joined Date
                  </p>
                  <p className="text-sm text-[#B3B3B3]">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>

                {/* ACCOUNT TYPE */}
                <div className="flex xl:justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B00]/20 bg-[#FF6B00]/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#FF8A35]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" />
                    ADMIN
                  </span>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* REGISTERED USERS */}
      <section className="overflow-visible rounded-2xl border border-[#303030] bg-[#101010] shadow-xl shadow-black/20">
        {/* SECTION HEADER */}
        <div className="flex flex-col gap-3 rounded-t-2xl border-b border-[#303030] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#383838] bg-[#1E1E1E] text-[#FF8A35]">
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
              <h3 className="text-lg font-bold tracking-tight text-white">
                Registered Users
              </h3>
              <p className="mt-1 text-xs text-[#858585]">
                View and manage registered members
              </p>
            </div>
          </div>

          <span className="w-fit shrink-0 rounded-full border border-[#303030] bg-[#1A1A1A] px-3 py-1.5 text-xs font-medium text-[#B3B3B3]">
            Member Directory
          </span>
        </div>

        {/* SEARCH & FILTERS */}
        <div className="relative z-20 flex flex-col gap-3 border-b border-[#303030] bg-[#121212] p-4 sm:p-5 lg:flex-row lg:items-center">
          {/* SEARCH BAR */}
          <div className="relative min-w-0 flex-1">
            <svg
              className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#777777]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
              <path d="m16 16 4 4" strokeWidth="1.8" strokeLinecap="round" />
            </svg>

            <input
              type="text"
              placeholder="Search by name, username or email..."
              className="h-12 w-full rounded-xl border border-[#303030] bg-[#0D0D0D] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-[#666666] hover:border-[#454545] focus:border-[#FF6B00]/70 focus:ring-2 focus:ring-[#FF6B00]/10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* SORT DROPDOWN */}
          <div className="relative w-full sm:w-[190px]">
            <button
              type="button"
              onClick={() => {
                setSortOpen(!sortOpen);
              }}
              className={`flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-[#0D0D0D] px-3.5 text-sm font-medium transition ${
                sortOpen
                  ? "border-[#FF6B00]/70 ring-2 ring-[#FF6B00]/10"
                  : "border-[#303030] hover:border-[#FF6B00]/50"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <svg
                  className="h-4 w-4 shrink-0 text-[#FF8A35]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M7 12h10m-7 6h4"
                  />
                </svg>

                <span className="truncate text-[#D0D0D0]">
                  {sortSelected === "newest"
                    ? "Newest First"
                    : sortSelected === "oldest"
                      ? "Oldest First"
                      : sortSelected === "ascending"
                        ? "Name (A-Z)"
                        : "Name (Z-A)"}
                </span>
              </span>

              <svg
                className={`h-4 w-4 shrink-0 text-[#777777] transition-transform duration-200 ${
                  sortOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="m7 10 5 5 5-5"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {sortOpen && (
              <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-full overflow-hidden rounded-xl border border-[#353535] bg-[#181818] p-1.5 shadow-2xl shadow-black/50">
                {[
                  { label: "Newest First", value: "newest" },
                  { label: "Oldest First", value: "oldest" },
                  { label: "Name (A-Z)", value: "ascending" },
                  { label: "Name (Z-A)", value: "descending" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSortSelected(option.value);
                      setSortOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                      sortSelected === option.value
                        ? "bg-[#FF6B00]/10 text-[#FF8A35]"
                        : "text-[#B3B3B3] hover:bg-[#252525] hover:text-white"
                    }`}
                  >
                    <span>{option.label}</span>

                    {sortSelected === option.value && (
                      <svg
                        className="h-4 w-4 text-[#FF8A35]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="m5 12 4 4L19 6"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* TABLE HEADER */}
        <div className="hidden grid-cols-[1.1fr_1fr_1.5fr_1fr_180px] gap-4 border-b border-[#303030] bg-[#151515] px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-[#777777] xl:grid">
          <span>Member</span>
          <span>Username</span>
          <span>Email Address</span>
          <span>Joined Date</span>
          <span className="text-right">Actions</span>
        </div>

        {/* REGISTERED USERS LIST */}
        <div className="divide-y divide-[#292929]">
          {[...handleSortingUser()]
            .filter((user) => !user.isAdmin)
            ?.map((user, index) => (
              <div
                key={user._id}
                className="grid grid-cols-1 gap-4 px-4 py-5 transition duration-200 hover:bg-[#181818] sm:px-6 xl:grid-cols-[1.1fr_1fr_1.5fr_1fr_180px] xl:items-center xl:gap-4"
              >
                {/* MEMBER */}
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#303030] bg-[#1E1E1E] text-sm font-bold text-[#FF8A35]">
                    {user.fullname?.charAt(0)?.toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.fullname}
                    </p>
                    <p className="mt-1 text-[11px] text-[#777777]">
                      Member #{index + 1}
                    </p>
                  </div>
                </div>

                {/* USERNAME */}
                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#777777] xl:hidden">
                    Username
                  </p>
                  <p className="break-all text-sm text-[#B3B3B3]">
                    @{user.username}
                  </p>
                </div>

                {/* EMAIL */}
                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#777777] xl:hidden">
                    Email Address
                  </p>
                  <p className="break-all text-sm text-[#B3B3B3]">
                    {user.email}
                  </p>
                </div>

                {/* JOINED DATE */}
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#777777] xl:hidden">
                    Joined Date
                  </p>
                  <p className="text-sm text-[#B3B3B3]">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-wrap items-center gap-2 xl:justify-end">
                  <button
                    type="button"
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#FF6B00]/25 bg-[#FF6B00]/10 px-3 text-xs font-semibold text-[#FF8A35] transition hover:border-[#FF6B00]/60 hover:bg-[#FF6B00]/20 sm:text-sm"
                    onClick={() => {
                      navigate(`/admin/users/${user._id}`);
                    }}
                  >
                    <FaUserEdit className="text-sm" />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#71302c]/60 bg-[#351917]/50 px-3 text-xs font-semibold text-[#FF8580] transition hover:border-[#FF5550] hover:bg-[#4a201d] sm:text-sm"
                    onClick={() => handleDeleteAccount(user._id)}
                  >
                    <MdDeleteForever className="text-base" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* EMPTY STATE */}
        {handleSortingUser().filter((user) => user.isAdmin === false).length ===
          0 && (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#303030] bg-[#1A1A1A] text-[#FF8A35]">
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m8-10a4 4 0 100-8 4 4 0 000 8zm12 10v-2a4 4 0 00-3-3.87"
                />
              </svg>
            </div>

            <h4 className="text-sm font-semibold text-white">No users found</h4>

            <p className="mt-1 text-xs text-[#777777]">
              Registered members will appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Users;
