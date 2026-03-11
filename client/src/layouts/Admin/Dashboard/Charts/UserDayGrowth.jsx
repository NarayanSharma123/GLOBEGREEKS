import React, { useState, useEffect } from "react";
import api from "../../../../utils/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { toast } from "react-toastify";

const UserDayGrowth = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/users/growth-chart/day`,
        );
        setData(res.data.result);
        toast.success("Fetched User day growth data  data.");
      } catch (error) {
        toast.error(
          "Failed to fetch User Day Growth Chart Data. Please try again.",
        );
      }
    };
    fetchData();
  }, []);

  return (
    <>
      {/* Chart Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-5 h-[350px]">
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Weekly Users
        </h2>

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="day" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip cursor={{ fill: "transparent" }} />
            <CartesianGrid
              strokeDasharray="5 5"
              stroke="#eee"
              className="dark:stroke-gray-700"
            />

            <Line
              type="monotone"
              dataKey="users"
              stroke="#6366F1"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default UserDayGrowth;
