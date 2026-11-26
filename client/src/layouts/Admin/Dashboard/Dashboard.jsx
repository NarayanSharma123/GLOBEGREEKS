import React, { useState } from "react";
import UsersLength from "./User/UsersLength.jsx";
import BlogsLength from "./Blog/BlogsLength.jsx";
import TotalLikes from "./Social/TotalLikes.jsx";
import TotalViews from "./Social/TotalViews.jsx";
import RecentUsers from "./User/RecentUsers.jsx";
import RecentBlogs from "./Blog/RecentBlogs.jsx";
import UserGrowthChart from "./Charts/UserGrowthChart.jsx";
import UserDayGrowth from "./Charts/UserDayGrowth.jsx";
import TopBlogs from "./Blog/TopBlogs.jsx";
import Summary from "./Summary/Summary.jsx";
import MainLoader from "../../../Pages/Loader/MainLoader.jsx";

const Dashboard = () => {
  const [loading, setLoading] = useState(false);

  if (loading) return <MainLoader />;

  return (
    <div className="w-full min-w-0 min-h-screen bg-[#121212] text-white p-3 sm:p-5 lg:p-6 xl:p-8 space-y-8 sm:space-y-10 overflow-hidden">
      {/* Dashboard Header */}
      <div className="space-y-2">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-xs sm:text-sm text-gray-500">
          Overview of your website performance and activities.
        </p>

        <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#FF8C42] to-[#FF6B00]" />
      </div>

      {/* 1. Overview Stats */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-semibold text-gray-200">
          Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          <UsersLength />
          <BlogsLength />
          <TotalLikes />
          <TotalViews />
        </div>
      </section>

      {/* 2. Analytics Section */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-semibold text-gray-200">
          Analytics
        </h2>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 min-w-0">
          <div className="min-w-0">
            <UserGrowthChart />
          </div>

          <div className="min-w-0">
            <UserDayGrowth />
          </div>
        </div>
      </section>

      {/* 3. Recent Activity */}
      <section className="space-y-4">
        <h2 className="text-base sm:text-lg font-semibold text-gray-200">
          Recent Activity
        </h2>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 min-w-0">
          <div className="min-w-0">
            <RecentUsers />
          </div>

          <div className="min-w-0">
            <RecentBlogs />
          </div>
        </div>
      </section>

      {/* 4. Top Performing Blogs */}
      <section className="space-y-4 min-w-0">
        <h2 className="text-base sm:text-lg font-semibold text-gray-200">
          Top Performing Blogs
        </h2>

        <div className="min-w-0">
          <TopBlogs />
        </div>
      </section>

      {/* 5. Overall Engagement Summary */}
      <section className="space-y-4 min-w-0">
        <h2 className="text-base sm:text-lg font-semibold text-gray-200">
          Engagement Summary
        </h2>

        <div className="min-w-0">
          <Summary />
        </div>
      </section>

      {/* Bottom Spacing */}
      <div className="h-6 sm:h-8" />
    </div>
  );
};

export default Dashboard;
