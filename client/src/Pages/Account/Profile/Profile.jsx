import React, { useEffect, useState } from "react";
import ProfileDetails from "./ProfileDetails";
import SocialStats from "./SocialStats";
import MyBlogs from "../My Blogs/MyBlogs";
import RecentBlogs from "./RecentBlogs";
import AboutAccount from "./AboutAccount";
import SocialLinks from "./SocialLinks";
import { toast } from "react-toastify";
import MainLoader from "../../Loader/MainLoader";
import api from "../../../utils/api";

const Profile = ({ user, userBlogs, blogsCount, handleDeleteBlogByUser }) => {
  const [likes, setLikes] = useState([]);
  const [views, setViews] = useState([]);

  // Get All Likes Count for user
  useEffect(() => {
    const GetAllLikesCountForUser = async () => {
      try {
        if (!user?._id) return;

        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/user/${user?._id}/total-likes`,
        );

        setLikes(res.data.likes);
      } catch (error) {
        console.log("Get all likes count for user error: ", error);
      }
    };

    GetAllLikesCountForUser();
  }, [user]);

  // Get All Views Count for user
  useEffect(() => {
    const GetAllViewsCountForUser = async () => {
      try {
        if (!user?._id) return;

        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/blog/user/${user?._id}/total-views`,
        );

        setViews(res.data.views);
      } catch (error) {
        console.log("Get all views count for user error: ", error);
      }
    };

    GetAllViewsCountForUser();
  }, [user]);

  return (
    <div className="flex w-full flex-col gap-5">
      <ProfileDetails user={user} />
      <SocialStats likes={likes} views={views} count={blogsCount} />

      <div className="grid w-full min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        {/* Left: Recent Blogs */}
        <div className="w-full min-w-0">
          <RecentBlogs
            blogs={userBlogs}
            deleteBlogByUser={handleDeleteBlogByUser}
          />
        </div>

        {/* Right: About Account + Social Links */}
        <div className="flex w-full min-w-0 flex-col gap-4">
          <AboutAccount user={user} />

          <SocialLinks user={user} />
        </div>
      </div>
    </div>
  );
};

export default Profile;
