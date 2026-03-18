import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Pages/Navbar/Navbar";
import HeadNavbar from "./Pages/Navbar/HeadNavbar";

import { ToastContainer, toast } from "react-toastify";

import Signup from "./Pages/Auth/Signup";
import Login from "./Pages/Auth/Login";
import Footer from "./Pages/Footer/Footer";
import Contact from "./Pages/Me/Contact";
import Home from "./Pages/Home/Home";
import Blogs from "./Pages/Blogs/Blogs";
import DetailedBlog from "./Pages/Blogs/Blog/detailedBlog";
import SearchPage from "./Pages/Search/SearchPage";
import About from "./Pages/Me/About";
import PrivacyPolicy from "./Pages/Policy/PrivacyPolicy";
import TermsConditions from "./Pages/Terms/TermsConditions";
import Support from "./Pages/Help/HelpCentre";
import ProfilePage from "./Pages/Auth/Profile/ProfilePage";

import AdminLayouts from "./layouts/Admin/Admin-Layouts";
import Users from "./layouts/Admin/Users/Users";
import Dashboard from "./layouts/Admin/Dashboard/Dashboard";
import BlogsLayout from "./layouts/Admin/Blogs/Blogs";
import AddBlogs from "./layouts/Admin/Blogs/AddBlogs";
import Privacy from "./layouts/Admin/Privacy/Privacy";
import Terms from "./layouts/Admin/Terms/Terms";
import Help from "./layouts/Admin/Help/Help";
import AddPrivacy from "./layouts/Admin/Privacy/AddPrivacy";
import AddTerms from "./layouts/Admin/Terms/AddTerms";
import AddHelp from "./layouts/Admin/Help/AddHelp";
import EditUser from "./layouts/Admin/Users/EditUser";

const App = () => {
  return (
    <>
      <ToastContainer />{" "}
      <header>
        <HeadNavbar />
        <Navbar />
      </header>
      <main className="bg-gray-50 dark:bg-[#0F172A]">
        <Routes>
          {/* Auth */}
          <Route path="/user/signup" element={<Signup />} />
          <Route path="/user/login" element={<Login />} />
          <Route path="/profile" element={<ProfilePage />} />

          {/* Search */}
          <Route path="/search" element={<SearchPage />} />
          {/* Home */}
          <Route path="/" element={<Home />} />
          {/* Blogs */}
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<DetailedBlog />} />
          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Privacy policy */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          {/* Terms & Conditions */}
          <Route path="/terms-conditions" element={<TermsConditions />} />
          {/* Support */}
          <Route path="/help-center" element={<Support />} />

          {/* ADMIN */}
          <Route path="/admin" element={<AdminLayouts />}>
            <Route path="users" element={<Users />} />
            <Route path="users/:id" element={<EditUser />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="blogs" element={<BlogsLayout />} />
            <Route path="blogs/add" element={<AddBlogs />} />
            <Route path="blogs/edit/:id" element={<AddBlogs />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="privacy/add" element={<AddPrivacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="terms/add" element={<AddTerms />} />
            <Route path="help" element={<Help />} />
            <Route path="help/add" element={<AddHelp />} />
          </Route>
        </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default App;
