import React, { useState, useEffect } from "react";
import api from "../../../../utils/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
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
      } catch (error) {
        toast.error(
          "Failed to fetch User Day Growth Chart Data. Please try again.",
        );
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-[#101010] border border-white/10 rounded-2xl shadow-lg p-5 h-[350px]">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-white">Weekly Users</h2>
        <p className="text-sm text-gray-500 mt-1">
          Daily user registration growth
        </p>
      </div>

      {/* Chart */}
      <div className="w-full h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#292929"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="#737373"
              tick={{ fill: "#A3A3A3", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />

            <YAxis
              stroke="#737373"
              tick={{ fill: "#A3A3A3", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />

            <Tooltip
              cursor={{ stroke: "#FF8C42", strokeDasharray: "4 4" }}
              contentStyle={{
                backgroundColor: "#1A1A1A",
                border: "1px solid #FF8C42",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "13px",
              }}
              labelStyle={{
                color: "#FF8C42",
                fontWeight: 600,
                marginBottom: "5px",
              }}
              itemStyle={{ color: "#fff" }}
            />

            <Line
              type="monotone"
              dataKey="users"
              name="Users"
              stroke="#FF8C42"
              strokeWidth={3}
              dot={{
                r: 4,
                fill: "#FF8C42",
                stroke: "#101010",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 7,
                fill: "#FF6B00",
                stroke: "#fff",
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UserDayGrowth;
