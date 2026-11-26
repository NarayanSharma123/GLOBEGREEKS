import React, { useState, useEffect } from "react";
import api from "../../../../utils/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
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
      } catch (error) {
        toast.error(
          "Failed to fetch User Monthly Growth Data. Please try again.",
        );
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full min-w-0 bg-[#101010] border border-white/10 rounded-2xl shadow-lg p-4 sm:p-5 h-[350px] sm:h-[380px]">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-base sm:text-lg font-semibold text-white">
          Monthly Users
        </h2>

        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Monthly user registration growth
        </p>
      </div>

      {/* Chart */}
      <div className="w-full h-[260px] sm:h-[285px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 5,
              left: -20,
              bottom: 5,
            }}
            barCategoryGap="25%"
          >
            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#292929"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              stroke="#737373"
              tick={{
                fill: "#A3A3A3",
                fontSize: 11,
              }}
              axisLine={false}
              tickLine={false}
              dy={10}
              interval="preserveStartEnd"
              minTickGap={10}
            />

            <YAxis
              stroke="#737373"
              tick={{
                fill: "#A3A3A3",
                fontSize: 11,
              }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              width={35}
            />

            <Tooltip
              cursor={{ fill: "rgba(255, 140, 66, 0.08)" }}
              contentStyle={{
                backgroundColor: "#1A1A1A",
                border: "1px solid #FF8C42",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "13px",
                padding: "10px 14px",
              }}
              labelStyle={{
                color: "#FF8C42",
                fontWeight: 600,
                marginBottom: "5px",
              }}
              itemStyle={{
                color: "#fff",
              }}
            />

            <Bar
              dataKey="users"
              name="Users"
              fill="#FF8C42"
              radius={[7, 7, 0, 0]}
              maxBarSize={45}
              activeBar={{
                fill: "#FF6B00",
                stroke: "#FF8C42",
                strokeWidth: 1,
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default UserGrowthChart;
