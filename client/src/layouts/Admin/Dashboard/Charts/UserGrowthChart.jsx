import React, { useState, useEffect } from "react";
import api from "../../../../utils/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { toast } from "react-toastify";

const UserGrowthChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/users/growth-chart/month`,
        );
        setData(res.data.result);
        toast.success("Fetched User Monthly Growth Data.");
      } catch (error) {
        toast.error(
          "Failed to fetch User Monthly Growth Data. Please try again.",
        );
      }
    };
    fetchData();
  }, []);

  const COLORS = [
    "#6366F1", // indigo
    "#22C55E", // green
    "#F59E0B", // yellow
    "#EF4444", // red
    "#0EA5E9", // sky
    "#A855F7", // purple
    "#14B8A6", // teal
  ];

  return (
    <>
      {/* Chart Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-5 h-[350px]">
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
          Monthly Users
        </h2>

        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip cursor={{ fill: "transparent" }} />
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              className="dark:stroke-gray-700"
            />

            <Bar dataKey="users" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

export default UserGrowthChart;
