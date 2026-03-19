import React, { useState, useEffect } from "react";
import api from "../../../../utils/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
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

  // 🎨 Dynamic Colors
  const getDynamicColor = (index, total) => {
    const hue = (index * 360) / total;
    return `hsl(${hue}, 70%, 55%)`;
  };

  // ✅ Custom Label (color = slice color)
  const renderCustomLabel = (props) => {
    const { cx, cy, midAngle, outerRadius, value, index } = props;

    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 18;

    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    const color = getDynamicColor(index, data.length); // 👈 same color

    return (
      <text
        x={x}
        y={y}
        fill={color} // 👈 SAME AS SLICE
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize={12}
        fontWeight="500"
      >
        {value}
      </text>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl w-full shadow-md p-4 sm:p-5 min-h-[350px] h-auto">
      <h2 className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
        Blog Categories
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            outerRadius="85%"
            innerRadius="50%"
            labelLine={true}
            label={renderCustomLabel}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getDynamicColor(index, data.length)}
              />
            ))}
          </Pie>

          {/* ✅ TOOLTIP (your original style) */}
          <Tooltip
            contentStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #d1d5db", // halka border
              borderRadius: "6px",
              color: "#000000",
            }}
            itemStyle={{ color: "#000000" }}
            labelStyle={{ color: "#000000" }}
          />

          {/* ✅ LEGEND */}
          <Legend
            verticalAlign="bottom"
            align="center"
            layout="horizontal"
            wrapperStyle={{
              fontSize: "12px",
              marginTop: "10px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CatStates;
