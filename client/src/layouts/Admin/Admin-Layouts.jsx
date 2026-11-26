import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { toast } from "react-toastify";
import { NavLink, Outlet } from "react-router-dom";

import {
  FaTachometerAlt,
  FaUsers,
  FaBlog,
  FaThLarge,
  FaImages,
  FaPalette,
  FaSearch,
  FaShieldAlt,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaGlobe,
  FaFileContract,
  FaFileSignature,
  FaUserShield,
  FaQuestionCircle,
  FaPlusCircle,
} from "react-icons/fa";

import { MdOutlineDashboard } from "react-icons/md";
import AdminAccessDenied from "./AdminAccessDenied";
import MainLoader from "../../Pages/Loader/MainLoader";

const AdminLayouts = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/profile`,
        );

        setUsers(res.data);
      } catch (error) {
        toast.error("Failed to load profile");
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    if (users && !users.isAdmin) {
      toast.error("You are not admin");
    }
  }, [users]);

  if (loading || users === null || users === undefined) {
    return <MainLoader />;
  }

  if (!users?.isAdmin) {
    return <AdminAccessDenied />;
  }

  // Navigation Data
  const navigationSections = [
    {
      title: "Main Menu",
      items: [
        {
          name: "Dashboard",
          path: "/admin/dashboard",
          icon: FaTachometerAlt,
        },
        {
          name: "Blog Management",
          path: "/admin/blogs",
          icon: FaBlog,
        },
        {
          name: "User Management",
          path: "/admin/users",
          icon: FaUsers,
        },
        {
          name: "Category Management",
          path: "/admin/categories",
          icon: FaThLarge,
        },
      ],
    },
    {
      title: "Website Management",
      items: [
        {
          name: "Media Library",
          path: "/admin/media",
          icon: FaImages,
        },
        // {
        //   name: "Website Appearance",
        //   path: "/admin/appearance",
        //   icon: FaPalette,
        // },
        {
          name: "SEO Settings",
          path: "/admin/seo",
          icon: FaSearch,
        },
      ],
    },
    {
      title: "Legal",
      items: [
        {
          name: "Privacy Policy",
          path: "/admin/privacy",
          icon: FaShieldAlt,
        },
        {
          name: "Add/Update Privacy",
          path: "/admin/privacy/manage",
          icon: FaUserShield,
        },
        {
          name: "Terms & Conditions",
          path: "/admin/terms",
          icon: FaFileContract,
        },
        {
          name: "Add/Update Terms",
          path: "/admin/terms/manage",
          icon: FaFileSignature,
        },
      ],
    },
    {
      title: "Support & Help",
      items: [
        {
          name: "Help Centre",
          path: "/admin/help",
          icon: FaQuestionCircle,
        },
        {
          name: "Add/Update Help Centre",
          path: "/admin/help/manage",
          icon: FaPlusCircle,
        },
      ],
    },
  ];

  // Navigation Items
  const renderNavItems = (items) =>
    items.map(({ name, path, icon: Icon }) => (
      <NavLink
        key={path}
        to={path}
        end
        onClick={() => setOpen(false)}
        className={({ isActive }) =>
          `group relative flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium transition-all duration-200
          ${
            isActive
              ? "border border-[#FF6B00]/25 bg-[#FF6B00]/10 text-[#FF8C42]"
              : "border border-transparent text-[#A3A3A3] hover:border-[#303030] hover:bg-[#1B1B1B] hover:text-white"
          }`
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              className={`shrink-0 text-[17px] transition-colors duration-200 ${
                isActive
                  ? "text-[#FF8C42]"
                  : "text-[#777777] group-hover:text-[#FF8C42]"
              }`}
            />

            <span className="flex-1">{name}</span>

            {isActive && (
              <span className="absolute right-0 top-2 h-8 w-[3px] rounded-l-full bg-[#FF8C42]" />
            )}
          </>
        )}
      </NavLink>
    ));

  return (
    <div className="relative min-h-screen bg-[#090909] text-[#F5F5F5]">
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-[270px] flex-col
          border-r border-[#303030] bg-[#101010]
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo Header */}
        <div className="flex h-[85px] shrink-0 items-center justify-between border-b border-[#303030] px-5">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF6B00]/20 bg-[#FF6B00]/10">
              <FaGlobe className="text-2xl text-[#FF8C42]" />
            </div>

            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-white">
                GLOBE<span className="text-[#FF6B00]">GREEKS</span>
              </h2>

              <p className="mt-0.5 text-[11px] tracking-[1.5px] text-[#777777]">
                ADMIN PANEL
              </p>
            </div>
          </NavLink>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-[#999999] transition hover:bg-[#252525] hover:text-[#FF8C42] lg:hidden"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="custom-scrollbar flex-1 space-y-7 overflow-y-auto px-3 py-6">
          {navigationSections.map((section) => (
            <div key={section.title}>
              {/* Section Heading */}
              <div className="mb-3 flex items-center gap-2 px-3">
                <span className="h-1 w-1 rounded-full bg-[#FF8C42]" />

                <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#777777]">
                  {section.title}
                </p>
              </div>

              {/* Section Links */}
              <div className="space-y-1">{renderNavItems(section.items)}</div>
            </div>
          ))}
        </nav>

        {/* Sidebar Bottom */}
        <div className="shrink-0 border-t border-[#303030] bg-[#101010] p-4">
          {/* Branding */}
          <div className="mb-3 rounded-xl border border-[#482B16] bg-gradient-to-br from-[#25170F] to-[#15110E] p-4 text-center transition-all duration-300 hover:border-[#FF8C42]/50">
            <div className="mb-2 text-3xl text-[#FF8C42]">
              <MdOutlineDashboard className="mx-auto" />
            </div>

            <p className="text-sm font-semibold text-white">
              Build. Grow. Inspire.
            </p>

            <p className="mt-1 text-[10px] font-semibold tracking-[1px] text-[#FF8C42]">
              GLOBEGREEKS
            </p>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-[13px] font-medium text-[#999999] transition-all duration-200 hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-400"
          >
            <FaSignOutAlt className="text-base" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen transition-all duration-300 lg:ml-[270px]">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-[85px] items-center justify-between border-b border-[#303030] bg-[#090909]/95 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          {/* Mobile Menu */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-[#303030] bg-[#151515] p-2.5 text-[#FF8C42] transition hover:border-[#FF6B00] hover:bg-[#1D1D1D] lg:hidden"
          >
            {open ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </button>

          {/* Welcome */}
          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-white">
              Welcome Back, Admin
            </p>

            <p className="mt-1 text-xs text-[#777777]">
              Manage your GLOBEGREEKS website
            </p>
          </div>

          {/* Admin Profile */}
          <div className="flex items-center gap-3 border-l border-[#303030] pl-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF8C42]/30 bg-[#FF6B00]/15 font-bold text-[#FF8C42]">
              A
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-white">Admin</p>

              <p className="text-xs text-[#777777]">Administrator</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-85px)] p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1600px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayouts;
