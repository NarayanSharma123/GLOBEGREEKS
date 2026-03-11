import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";
import { toast } from "react-toastify";

const TotalLikes = () => {
  const [totalLikes, setTotalLikes] = useState(0);

  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/total-likes`,
        );
        setTotalLikes(res.data.totalLikes);
        toast.success("Fetched Total likes data");
      } catch (error) {
        toast.error("Failed to load Total likes. Please try again.");
      }
    };

    fetchLikes();
  }, []);

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-gradient-to-r from-violet-500 to-violet-700 text-white p-6 rounded-2xl shadow-lg w-54 text-center hover:scale-105 transition duration-300 dark:shadow-gray-900/50">
        <h3 className="text-lg font-semibold mb-2">Total Likes</h3>
        <p className="text-4xl font-bold">{totalLikes}</p>
      </div>
    </div>
  );
};

export default TotalLikes;
