import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";
import { toast } from "react-toastify";

const TotalViews = () => {
  const [totalViews, setTotalViews] = useState(0);

  useEffect(() => {
    const fetchViews = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/total-views`,
        );
        setTotalViews(res.data.totalViews);
        toast.success("Fetched total views data.");
      } catch (error) {
        toast.error("Failed to load Total views. Please try again.");
      }
    };

    fetchViews();
  }, []);

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-gradient-to-r from-teal-500 to-teal-700 text-white p-6 rounded-2xl shadow-lg w-54 text-center hover:scale-105 transition duration-300 dark:shadow-gray-900/50">
        <h3 className="text-lg font-semibold mb-2">Total Views</h3>
        <p className="text-4xl font-bold">{totalViews}</p>
      </div>
    </div>
  );
};

export default TotalViews;
