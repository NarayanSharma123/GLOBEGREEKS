import React from "react";

const MainCat = () => {
  const categories = [
    { name: "Tech", bg: "bg-blue-500", text: "text-white" },
    { name: "AI Future", bg: "bg-indigo-500", text: "text-white" },
    { name: "Startups", bg: "bg-yellow-400", text: "text-black" },
    { name: "Money", bg: "bg-green-500", text: "text-white" },
    { name: "Investing", bg: "bg-emerald-500", text: "text-white" },

    { name: "Fitness", bg: "bg-red-500", text: "text-white" },
    { name: "Mindset", bg: "bg-pink-500", text: "text-white" },
    { name: "Growth", bg: "bg-rose-500", text: "text-white" },
    { name: "Careers", bg: "bg-cyan-500", text: "text-white" },
    { name: "Study", bg: "bg-sky-500", text: "text-white" },

    { name: "Travel", bg: "bg-orange-500", text: "text-white" },
    { name: "Food", bg: "bg-amber-400", text: "text-black" },
    { name: "Style", bg: "bg-fuchsia-500", text: "text-white" },
    { name: "Beauty", bg: "bg-pink-600", text: "text-white" },
    { name: "Parenting", bg: "bg-lime-500", text: "text-black" },

    { name: "Decor", bg: "bg-teal-500", text: "text-white" },
    { name: "Realty", bg: "bg-stone-500", text: "text-white" },
    { name: "Cars", bg: "bg-slate-600", text: "text-white" },
    { name: "Gaming", bg: "bg-purple-600", text: "text-white" },
    { name: "Movies", bg: "bg-red-600", text: "text-white" },

    { name: "Marketing", bg: "bg-violet-500", text: "text-white" },
    { name: "Freelance", bg: "bg-indigo-400", text: "text-white" },
    { name: "Crypto", bg: "bg-yellow-300", text: "text-black" },
    { name: "Security", bg: "bg-gray-600", text: "text-white" },
    { name: "Focus", bg: "bg-blue-400", text: "text-white" },

    { name: "Success", bg: "bg-orange-600", text: "text-white" },
    { name: "History", bg: "bg-neutral-600", text: "text-white" },
    { name: "Science", bg: "bg-indigo-600", text: "text-white" },
    { name: "Climate", bg: "bg-green-600", text: "text-white" },
    { name: "Spiritual", bg: "bg-purple-500", text: "text-white" },
  ];

  return (
    <div className="w-full flex justify-center bg-[#282A35] items-center h-auto text-white gap-2 flex-col py-6">
      <div className="flex justify-center mb-8">
        <h1 className="font-bold text-3xl">Main Blog Categories</h1>
      </div>
      <div className="w-full flex flex-wrap gap-5 justify-center p-3">
        {categories.map((cat, idx) => {
          return (
            <div
              key={idx}
              className={`w-[150px]  font-bold text-lg dark:brightness-90 flex h-[110px] justify-center items-center ${cat.bg} ${cat.text} rounded-xl`}
            >
              {cat.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MainCat;
