import React from "react";
import { Link } from "react-router-dom";

const BlogNotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 dark:bg-slate-950">
      <div className="text-center max-w-xl">
        <h1 className="text-6xl font-bold text-gray-900 mb-4 dark:text-gray-100">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-800 mb-3 dark:text-gray-200">
          Blog Not Found
        </h2>

        <p className="text-gray-600 mb-8 dark:text-gray-400">
          Oops! The blog you’re looking for doesn’t exist or may have been
          removed.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/blogs"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition dark:bg-blue-500 dark:hover:bg-blue-400"
          >
            Back to Blogs
          </Link>

          <Link
            to="/"
            className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-100 transition dark:border-gray-600 dark:text-gray-200 dark:hover:bg-slate-800"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogNotFound;
