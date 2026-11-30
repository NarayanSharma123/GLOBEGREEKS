import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Navbar from "./Pages/Navbar/Navbar";
import Footer from "./Pages/Footer/Footer";

import Signup from "./Pages/Auth/Signup";
import Login from "./Pages/Auth/Login";

import Home from "./Pages/Home/Home";
import Blogs from "./Pages/Blogs/Blogs";
import DetailedBlog from "./Pages/Blogs/Blog/detailedBlog";
import SearchPage from "./Pages/Search/SearchPage";

import Contact from "./Pages/Me/Contact";
import About from "./Pages/Me/About";

import PrivacyPolicy from "./Pages/Policy/PrivacyPolicy";
import TermsConditions from "./Pages/Terms/TermsConditions";
import Support from "./Pages/Help/HelpCentre";

import Account from "./Pages/Account/Account";
import AddBlogsByUser from "./Pages/Account/Add Blogs/AddBlogsByUser";
import EditProfile from "./Pages/Account/Profile/EditProfile";

import NotFound from "./Pages/NotFound";

// Protected Route
import ProtectedRoute from "./ProtectedRoute";

// Admin Components
import AdminLayouts from "./layouts/Admin/Admin-Layouts";
import Users from "./layouts/Admin/Users/Users";
import Dashboard from "./layouts/Admin/Dashboard/Dashboard";
import BlogsLayout from "./layouts/Admin/Blogs/Blogs";
import EditBlogs from "./layouts/Admin/Blogs/EditBlogs";

import Privacy from "./layouts/Admin/Privacy/Privacy";
import AddPrivacy from "./layouts/Admin/Privacy/AddPrivacy";

import Terms from "./layouts/Admin/Terms/Terms";
import AddTerms from "./layouts/Admin/Terms/AddTerms";

import Help from "./layouts/Admin/Help/Help";
import AddHelp from "./layouts/Admin/Help/AddHelp";

import EditUser from "./layouts/Admin/Users/EditUser";

import MediaLibrary from "./layouts/Admin/Media/Media-Library";

import Categories from "./layouts/Admin/Category/Categories";
import AddCat from "./layouts/Admin/Category/AddCat";

import SEOSettings from "./layouts/Admin/seo/SEOSettings";

const App = () => {
  return (
    <div className="bg-[#121212]">
      <ToastContainer autoClose={2000} />

      <header>
        <Navbar />
      </header>

      <main className="px-4">
        <Routes>
          {/* ================= PUBLIC ROUTES ================= */}

          {/* Auth */}
          <Route path="/user/signup" element={<Signup />} />
          <Route path="/user/login" element={<Login />} />

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Blogs */}
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<DetailedBlog />} />

          {/* Search */}
          <Route path="/search" element={<SearchPage />} />

          {/* About & Contact */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Policies */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />

          {/* Help Center */}
          <Route path="/help-center" element={<Support />} />

          {/* Not Found */}
          <Route path="/not-found" element={<NotFound />} />

          {/* ================= PROTECTED ROUTES ================= */}

          <Route element={<ProtectedRoute />}>
            {/* User Account */}
            <Route path="/profile" element={<Account />} />
            <Route path="/profile/edit" element={<EditProfile />} />

            {/* User Blogs */}
            <Route path="/user/blogs/add" element={<AddBlogsByUser />} />

            <Route path="/user/blogs/edit/:id" element={<AddBlogsByUser />} />

            {/* ================= ADMIN ROUTES ================= */}

            <Route path="/admin" element={<AdminLayouts />}>
              <Route index element={<Dashboard />} />

              {/* Users */}
              <Route path="users" element={<Users />} />
              <Route path="users/:id" element={<EditUser />} />

              {/* Blogs */}
              <Route path="blogs" element={<BlogsLayout />} />
              <Route path="blogs/edit/:id" element={<EditBlogs />} />

              {/* Media */}
              <Route path="media" element={<MediaLibrary />} />

              {/* Categories */}
              <Route path="categories" element={<Categories />} />
              <Route path="categories/add" element={<AddCat />} />
              <Route path="categories/edit/:categoryId" element={<AddCat />} />

              {/* Privacy */}
              <Route path="privacy" element={<Privacy />} />
              <Route path="privacy/manage" element={<AddPrivacy />} />

              {/* Terms */}
              <Route path="terms" element={<Terms />} />
              <Route path="terms/manage" element={<AddTerms />} />

              {/* Help */}
              <Route path="help" element={<Help />} />
              <Route path="help/manage" element={<AddHelp />} />

              {/* SEO */}
              <Route path="seo" element={<SEOSettings />} />
            </Route>
          </Route>

          {/* ================= CATCH ALL ROUTE ================= */}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default App;
