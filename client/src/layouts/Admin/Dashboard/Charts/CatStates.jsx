import React, { useState, useEffect } from "react";
import api from "../../../../utils/api";
import {
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { toast } from "react-toastify";

const CatStates = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/blogs/category-stats`,
        );
        setData(res.data.data);
        toast.success("Fetched Category States.");
      } catch (error) {
        toast.error(
          "Unable to load category states right now. Please refresh the page.",
        );
      }
    };
    fetchData();
  }, []);

  // const COLORS = [];
  const getDynamicColor = (index, total) => {
    const hue = (index * 360) / total;
    return `hsl(${hue}, 70%, 55%)`;
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-5 h-[350px]">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
        Blog Categories
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={60}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getDynamicColor(index, data.length)}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "none",
              borderRadius: "8px",
              color: "#ffffff",
            }}
            itemStyle={{ color: "#ffffff" }}
            labelStyle={{ color: "#ffffff" }}
          />

          <Legend wrapperStyle={{ color: "#9CA3AF" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CatStates;
