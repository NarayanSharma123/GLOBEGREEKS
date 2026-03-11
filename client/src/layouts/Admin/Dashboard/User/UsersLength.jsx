import React, { useEffect, useState } from "react";
import api from "../../../../utils/api";

const UsersLength = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/users`,
        );
        setUsers(res.data);
        toast.success("Fetched Users Length");
      } catch (error) {
        toast.error("Failed to fetched users Length,Try again.");
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex justify-center mt-10">
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-700 text-white p-6 rounded-2xl shadow-lg w-54 text-center hover:scale-105 transition duration-300 dark:shadow-gray-900/50">
        <h3 className="text-lg font-semibold mb-2">Total Users</h3>
        <p className="text-4xl font-bold">{users.length}</p>
      </div>
    </div>
  );
};

export default UsersLength;
