import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";

const RecentUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`,
        );
        setUsers(res.data);
        toast.success("Successfully fetched recent users data.");
      } catch (error) {
        toast.error("Failed to fetched recent users data,Try again.");
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="bg-white dark:bg-gray-900 h-62 shadow-lg rounded-2xl p-6 lg:w-[450px] max-w-2xl mx-auto mt-10">
        <h2 className="text-xl font-bold mb-4 text-gray-700 dark:text-gray-200">
          Recent Users
        </h2>

        <div className="space-y-4 overflow-auto h-[83%]">
          {[...users]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5)
            .map((user) => (
              <div
                key={user._id}
                className="flex justify-between items-center bg-gray-50 dark:bg-gray-800 p-4 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              >
                <div>
                  <p className="font-semibold text-gray-800 dark:text-gray-100">
                    {user.fullname}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {user.email}
                  </p>
                </div>

                <span className="text-sm text-gray-400">
                  {new Date(user.createdAt).toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                    day: "numeric",
                  })}
                </span>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default RecentUsers;
