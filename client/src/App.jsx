import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Pages/Navbar/Navbar";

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

import AdminLayouts from "./layouts/Admin/Admin-Layouts";
import Users from "./layouts/Admin/Users/Users";
import Dashboard from "./layouts/Admin/Dashboard/Dashboard";
import BlogsLayout from "./layouts/Admin/Blogs/Blogs";
// import AddBlogs from "./layouts/Admin/Blogs/AddBlogs";
import Privacy from "./layouts/Admin/Privacy/Privacy";
import Terms from "./layouts/Admin/Terms/Terms";
import Help from "./layouts/Admin/Help/Help";
import AddPrivacy from "./layouts/Admin/Privacy/AddPrivacy";
import AddTerms from "./layouts/Admin/Terms/AddTerms";
import AddHelp from "./layouts/Admin/Help/AddHelp";
import EditUser from "./layouts/Admin/Users/EditUser";
import Account from "./Pages/Account/Account";
import AddBlogsByUser from "./Pages/Account/Add Blogs/AddBlogsByUser";
import NotFound from "./Pages/NotFound";
import EditProfile from "./Pages/Account/Profile/EditProfile";
import MediaLibrary from "./layouts/Admin/Media/Media-Library";
import EditBlogs from "./layouts/Admin/Blogs/EditBlogs";
import Categories from "./layouts/Admin/Category/Categories";
import AddCat from "./layouts/Admin/Category/AddCat";
import SEOSettings from "./layouts/Admin/seo/SEOSettings";

const App = () => {
  return (
    <div className="bg-[#121212]">
      <ToastContainer autoClose={2000} />{" "}
      <header>
        <Navbar />
      </header>
      <main className="px-4">
        <Routes>
          <Route path="/not-found" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />

          {/* Auth */}
          <Route path="/user/signup" element={<Signup />} />
          <Route path="/user/login" element={<Login />} />

          <Route path="/profile" element={<Account />} />
          <Route path="/profile/edit" element={<EditProfile />} />

          <Route path="/user/blogs/add" element={<AddBlogsByUser />} />
          <Route path="/user/blogs/edit/:id" element={<AddBlogsByUser />} />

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
            <Route path="media" element={<MediaLibrary />} />
            <Route path="categories" element={<Categories />} />
            <Route path="categories/add" element={<AddCat />} />
            <Route path="categories/edit/:categoryId" element={<AddCat />} />
            <Route path="blogs/edit/:id" element={<EditBlogs />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="privacy/manage" element={<AddPrivacy />} />
            <Route path="terms" element={<Terms />} />
            <Route path="terms/manage" element={<AddTerms />} />
            <Route path="help" element={<Help />} />
            <Route path="help/manage" element={<AddHelp />} />
            <Route path="seo" element={<SEOSettings />} />
          </Route>
        </Routes>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default App;
