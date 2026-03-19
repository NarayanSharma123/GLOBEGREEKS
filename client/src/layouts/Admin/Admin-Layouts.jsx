import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { NavLink, Outlet } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUser,
  FaBlog,
  FaShieldAlt,
  FaFileContract,
  FaHamburger,
} from "react-icons/fa";
import { IoMdAddCircle, IoMdHelpCircle } from "react-icons/io";
import { GiCrossedBones } from "react-icons/gi";
import AdminAccessDenied from "./AdminAccessDenied";
import Loading from "../../Pages/Loader/Loading";

const AdminLayouts = () => {
  const [open, setOpen] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [loading, setLoading] = useState(false);

  const [users, setUsers] = useState(null);

  const navigate = useNavigate();

  const tabClass = ({ isActive }) =>
    `flex items-center gap-3 w-full p-3 rounded-lg transition-all duration-200
     ${
       isActive
         ? "bg-blue-600 text-white shadow-md"
         : "text-gray-900 dark:text-gray-500 hover:text-gray-900 hover:bg-gray-200"
     }`;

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
    return <Loading />;
  }

  if (!users?.isAdmin) {
    return <AdminAccessDenied />;
  }

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 mt-26 relative">
      {/* Overlay (Mobile Only) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed top-26 left-0 h-full w-64 
        bg-white dark:bg-gray-800
        shadow-lg p-4
        transition-transform duration-300 ease-in-out z-40
        ${open ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
            Admin Panel
          </h2>

          {/* Cross Icon */}
          {open && (
            <GiCrossedBones
              onMouseEnter={() => setAnimate(true)}
              onAnimationEnd={() => setAnimate(false)}
              onClick={() => setOpen(false)}
              className={`cursor-pointer text-red-600 dark:text-red-400 text-xl
            ${animate ? "animate__animated animate__rotateIn" : ""}`}
            />
          )}
        </div>

        <nav className="flex flex-col gap-2 mb-20 overflow-auto h-[400px]">
          <NavLink to="/admin/dashboard" className={tabClass}>
            <FaTachometerAlt /> Dashboard
          </NavLink>

          <NavLink to="/admin/users" className={tabClass}>
            <FaUser /> Users
          </NavLink>

          <NavLink to="/admin/blogs" className={tabClass}>
            <FaBlog /> Blogs
          </NavLink>

          <NavLink to="/admin/blogs/add" className={tabClass}>
            <IoMdAddCircle /> Add Blogs
          </NavLink>

          <NavLink to="/admin/privacy" className={tabClass}>
            <FaShieldAlt /> Privacy Policy
          </NavLink>

          <NavLink to="/admin/privacy/add" className={tabClass}>
            <IoMdAddCircle /> Add Privacy Policy
          </NavLink>

          <NavLink to="/admin/terms" className={tabClass}>
            <FaFileContract /> Terms & Conditions
          </NavLink>

          <NavLink to="/admin/terms/add" className={tabClass}>
            <IoMdAddCircle /> Add Terms
          </NavLink>

          <NavLink to="/admin/help" className={tabClass}>
            <IoMdHelpCircle /> Help Center
          </NavLink>

          <NavLink to="/admin/help/add" className={tabClass}>
            <IoMdAddCircle /> Add Help
          </NavLink>
        </nav>
      </div>

      {/* Hamburger Icon */}
      {!open && (
        <FaHamburger
          className="fixed top-27 left-4 text-gray-700 dark:text-gray-200 text-2xl cursor-pointer z-50 animate__animated animate__flip"
          onClick={() => setOpen(true)}
        />
      )}

      {/* Content Area */}
      <div
        className={`
        flex-1 p-6 transition-all duration-300
        ${open ? "md:ml-64" : "ml-0"}
      `}
      >
        <div
          className="bg-white dark:bg-gray-800 shadow-md rounded-lg 
  min-h-[80vh] sm:min-h-[85vh] lg:min-h-[90vh] 
  p-3 sm:p-4 lg:p-6 
  mx-2 sm:mx-4 lg:mx-6 
  overflow-hidden sm:overflow-auto"
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayouts;
