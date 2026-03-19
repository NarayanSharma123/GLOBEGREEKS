import React, { useState } from "react";
import UsersLength from "./User/UsersLength.jsx";
import BlogsLength from "./Blog/BlogsLength.jsx";
import TotalLikes from "./Social/TotalLikes.jsx";
import TotalViews from "./Social/TotalViews.jsx";
import RecentUsers from "./User/RecentUsers.jsx";
import RecentBlogs from "./Blog/RecentBlogs.jsx";
import UserGrowthChart from "./Charts/UserGrowthChart.jsx";
import UserDayGrowth from "./Charts/UserDayGrowth.jsx";
import CatStates from "./Charts/CatStates.jsx";
import TopBlogs from "./Blog/TopBlogs.jsx";
import Summary from "./Summary/Summary.jsx";
import Loading from "../../../Pages/Loader/Loading.jsx";

const Dashboard = () => {
  const [loading, setLoading] = useState(false);
  if (loading) return <Loading />;

  return (
    <div className="p-6 space-y-10">
      {/* 1️⃣ Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <UsersLength />
        <BlogsLength />
        <TotalLikes />
        <TotalViews />
      </div>

      {/* 2️⃣ Analytics Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        <UserGrowthChart />
        <UserDayGrowth />

        <div className="sm:col-span-2 lg:col-span-2">
          <CatStates />
        </div>
      </div>

      {/* 3️⃣ Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentUsers />
        <RecentBlogs />
      </div>

      {/* 4️⃣ Top Performing Blogs */}
      <div>
        <TopBlogs />
      </div>

      {/* 5️⃣ Overall Engagement Summary */}
      <div>
        <Summary />
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  );
};

export default Dashboard;
