import React, { useRef, useState, useEffect } from "react";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";
import { FaLayerGroup } from "react-icons/fa6";
import api from "../../utils/api";
import { toast } from "react-toastify";

const CatNavbar = ({ selectedCat, setSelectedCat }) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [category, setCategory] = useState([]);

  // Fetch all categories
  useEffect(() => {
    const GetAllCategory = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/categories/all`,
        );

        setCategory(res.data.categories);
      } catch (error) {
        console.log("Category fetching error: ", error);
      }
    };

    GetAllCategory();
  }, []);

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth < container.scrollWidth - 2,
    );
  };

  const scrollCategories = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    updateScrollButtons();

    container.addEventListener("scroll", updateScrollButtons, {
      passive: true,
    });

    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener("scroll", updateScrollButtons);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const selectedButton = Array.from(
      container.querySelectorAll("[data-category]"),
    ).find((button) => button.dataset.category === selectedCat);

    if (selectedButton) {
      const containerRect = container.getBoundingClientRect();
      const buttonRect = selectedButton.getBoundingClientRect();

      if (
        buttonRect.left < containerRect.left ||
        buttonRect.right > containerRect.right
      ) {
        selectedButton.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest",
        });
      }
    }
  }, [selectedCat]);


return (
  <div className="sticky top-0 z-40 w-full border-b mb-12 border-[#303030] bg-[#121212]/95 backdrop-blur-xl">
    <div className="mx-auto max-w-[1600px] px-3 py-3 sm:px-5">
      {/* Scrollable Categories */}
      <div className="relative flex items-center">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => scrollCategories(-1)}
          disabled={!canScrollLeft}
          aria-label="Scroll categories left"
          className={`absolute left-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#303030] bg-[#1E1E1E] text-2xl text-[#F5F5F5] shadow-lg transition-all hover:border-[#FF6B00]/50 cursor-pointer hover:bg-[#252525] hover:text-[#FF8C42] disabled:pointer-events-none disabled:opacity-0 ${
            canScrollLeft ? "opacity-100" : "opacity-0"
          }`}
        >
          <MdKeyboardArrowLeft />
        </button>

        {/* Left Fade */}
        <div
          className={`pointer-events-none absolute bottom-0 left-0 top-0 z-[5] w-10 bg-gradient-to-r from-[#121212] to-transparent transition-opacity ${
            canScrollLeft ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          ref={scrollRef}
          className="flex w-full items-center gap-2 overflow-x-auto scroll-smooth px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* All Category */}
          <button
            type="button"
            data-category="All"
            onClick={() => setSelectedCat("All")}
            aria-pressed={selectedCat === "All"}
            className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold cursor-pointer transition-all duration-200 sm:text-sm ${
              selectedCat === "All"
                ? "border-[#FF6B00] bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/15"
                : "border-[#303030] bg-[#181818] text-[#B3B3B3] hover:border-[#FF6B00]/50 hover:bg-[#252525] hover:text-[#FF8C42]"
            }`}
          >
            All
          </button>

          {/* Backend Categories */}
          {category
            ?.filter((cat) => cat?.isActive === true)
            ?.map((cat) => {
              const isActive = selectedCat === cat.name;

              return (
                <button
                  key={cat?._id}
                  type="button"
                  data-category={cat.name}
                  onClick={() => setSelectedCat(cat?.name)}
                  aria-pressed={isActive}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold cursor-pointer transition-all duration-200 sm:text-sm ${
                    isActive
                      ? "border-[#FF6B00] bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/15"
                      : "border-[#303030] bg-[#181818] text-[#B3B3B3] hover:border-[#FF6B00]/50 hover:bg-[#252525] hover:text-[#FF8C42]"
                  }`}
                >
                  {cat?.name}
                </button>
              );
            })}

          {/* Other Category */}
          <button
            type="button"
            data-category="Other"
            onClick={() => setSelectedCat("Other")}
            aria-pressed={selectedCat === "Other"}
            className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold cursor-pointer transition-all duration-200 sm:text-sm ${
              selectedCat === "Other"
                ? "border-[#FF6B00] bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/15"
                : "border-[#303030] bg-[#181818] text-[#B3B3B3] hover:border-[#FF6B00]/50 hover:bg-[#252525] hover:text-[#FF8C42]"
            }`}
          >
            Other
          </button>
        </div>

        {/* Right Fade */}
        <div
          className={`pointer-events-none absolute bottom-0 right-0 top-0 z-[5] w-10 bg-gradient-to-l from-[#121212] to-transparent transition-opacity ${
            canScrollRight ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => scrollCategories(1)}
          disabled={!canScrollRight}
          aria-label="Scroll categories right"
          className={`absolute cursor-pointer right-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#303030] bg-[#1E1E1E] text-2xl text-[#F5F5F5] shadow-lg transition-all hover:border-[#FF6B00]/50 hover:bg-[#252525] hover:text-[#FF8C42] disabled:pointer-events-none disabled:opacity-0 ${
            canScrollRight ? "opacity-100" : "opacity-0"
          }`}
        >
          <MdKeyboardArrowRight />
        </button>
      </div>
    </div>
  </div>
);

};

export default CatNavbar;
