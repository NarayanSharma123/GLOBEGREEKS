import React, { useEffect, useMemo, useState } from "react";
import {
  FiSearch,
  FiGrid,
  FiList,
  FiImage,
  FiMoreVertical,
  FiEye,
  FiCopy,
  FiX,
  FiFilter,
  FiHardDrive,
  FiCheck,
} from "react-icons/fi";
import { MdContentCopy } from "react-icons/md";
import api from "../../../utils/api";
import MainLoader from "../../../Pages/Loader/MainLoader";
import { toast } from "react-toastify";

const MediaLibrary = () => {
  const [media, setMedia] = useState([]);
  const [imageSize, setImageSize] = useState({});
  const [searchResults, setSearchResults] = useState(null);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(null);
  const [view, setView] = useState("grid");
  const [selectedImage, setSelectedImage] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const GetAllBlogsMedia = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/media`,
        );

        const mediaData = res.data.media || [];
        setMedia(mediaData);

        const sizes = {};

        await Promise.all(
          mediaData?.map(async (item) => {
            try {
              const response = await fetch(item?.img);

              if (!response.ok) throw new Error("Image fetch failed");

              const blob = await response.blob();

              sizes[item._id] =
                blob.size > 0
                  ? (blob.size / (1024 * 1024)).toFixed(2) + " MB"
                  : "N/A";
            } catch {
              sizes[item._id] = "N/A";
            }
          }),
        );

        setImageSize(sizes);

        if (res.data.media.length > 0) {
          toast.success("Media loaded successfully!");
        } else {
          toast.info("No media available at the moment.");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Something went wrong!");
      } finally {
        setLoading(false);
      }
    };

    GetAllBlogsMedia();
  }, []);

  // Search media
  useEffect(() => {
    if (!search.trim()) {
      setSearchResults(null);
      return;
    }
    const SearchMediaByAdmin = async () => {
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/admin/media/search?q=${encodeURIComponent(search)}`,
        );

        setSearchResults(res.data.media);
      } catch (error) {
        toast.error(error.response?.data?.message || "Something went wrong!");
        setSearchResults([]);
      }
    };

    SearchMediaByAdmin();
  }, [search]);

  const filteredMedia = useMemo(() => {
    return (searchResults ?? media)?.filter(
      (item) =>
        item?.img &&
        item?.title?.toLowerCase().includes(search.trim().toLowerCase()),
    );
  }, [media, searchResults, search]);

  const totalStorage = Object.values(imageSize).reduce((total, size) => {
    const value = parseFloat(size);
    return total + (size !== "N/A" && !isNaN(value) ? value : 0);
  }, 0);

  const handleCopy = async (url, id) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1500);
    } catch (error) {
      console.log("Copy failed:", error);
    }
  };

  if (loading) {
    return <MainLoader />;
  }

  return (
    <div
      className="min-h-screen w-full bg-[#121212] px-4 py-6 text-[#F5F5F5] sm:px-6 lg:px-8"
      onClick={() => setOpen(null)}
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Media Library
            </h1>
            <p className="mt-2 text-sm text-[#888]">
              Manage and organize all your website media files.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              label: "Total Images",
              value: filteredMedia.length,
              icon: <FiImage />,
            },
            {
              label: "Total Storage",
              value: `${totalStorage.toFixed(2)} MB`,
              icon: <FiHardDrive />,
            },
          ]?.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-xl border border-[#303030] bg-[#101010] p-5 transition-all duration-300 hover:border-[#FF6B00]/50"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#999]">{stat.label}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-lg text-[#FF8C42] transition-colors group-hover:bg-[#FF6B00]/20">
                  {stat.icon}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-bold">{stat.value}</h2>
            </div>
          ))}
        </div>

        {/* Library */}
        <div className="overflow-hidden rounded-xl border border-[#303030] bg-[#101010]">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b border-[#303030] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777]" />
              <input
                type="text"
                placeholder="Search media files..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-[#303030] bg-[#171717] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-[#666] focus:border-[#FF6B00]"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-[#888]">
                <FiFilter />
                <span>{filteredMedia?.length} files</span>
              </div>

              <div className="flex rounded-lg border border-[#303030] bg-[#171717] p-1">
                <button
                  onClick={() => setView("grid")}
                  className={`rounded-md p-2 cursor-pointer transition ${
                    view === "grid"
                      ? "bg-[#FF6B00] text-white"
                      : "text-[#888] hover:text-white"
                  }`}
                  title="Grid view"
                >
                  <FiGrid size={17} />
                </button>

                <button
                  onClick={() => setView("list")}
                  className={`rounded-md cursor-pointer p-2 transition ${
                    view === "list"
                      ? "bg-[#FF6B00] text-white"
                      : "text-[#888] hover:text-white"
                  }`}
                  title="List view"
                >
                  <FiList size={17} />
                </button>
              </div>
            </div>
          </div>

          {/* Media Content */}
          {filteredMedia.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <FiImage size={38} className="mb-4 text-[#555]" />
              <h3 className="text-base font-semibold text-[#ddd]">
                No images found
              </h3>
              <p className="mt-2 text-sm text-[#777]">
                Try searching with a different name.
              </p>
            </div>
          ) : view === "list" ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="border-b border-[#303030] bg-[#171717]">
                  <tr className="text-xs uppercase tracking-wider text-[#888]">
                    <th className="px-5 py-4 font-medium">Image</th>
                    <th className="px-5 py-4 font-medium">File Size</th>
                    <th className="px-5 py-4 font-medium">Uploaded</th>
                    <th className="px-5 py-4 text-center font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#303030]">
                  {filteredMedia?.map((item) => (
                    <tr
                      key={item._id}
                      className="group transition-colors hover:bg-[#181818]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-4">
                          <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-[#303030] bg-[#202020]">
                            <img
                              src={item.img}
                              alt={item.title}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>

                          <p className="max-w-[280px] truncate text-sm font-medium text-[#F5F5F5]">
                            {item?.title || ""}
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-[#aaa]">
                        {imageSize[item._id] || "Calculating..."}
                      </td>

                      <td className="px-5 py-4 text-sm text-[#aaa]">
                        {item.date ||
                          new Date(item.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedImage(item)}
                            title="Preview"
                            className="rounded-lg border cursor-pointer border-[#303030] bg-[#202020] p-2 text-[#aaa] transition hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                          >
                            <FiEye size={16} />
                          </button>

                          <button
                            onClick={() => handleCopy(item.img, item._id)}
                            title="Copy URL"
                            className="rounded-lg border cursor-pointer border-[#303030] bg-[#202020] p-2 text-[#aaa] transition hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/10 hover:text-[#FF8C42]"
                          >
                            {copiedId === item._id ? (
                              <FiCheck size={16} />
                            ) : (
                              <MdContentCopy size={16} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid w-full grid-cols-1 gap-5 p-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMedia?.map((item) => (
                <div
                  key={item._id}
                  className="group overflow-hidden rounded-xl border border-[#303030] bg-[#101010] transition-all duration-300 hover:border-[#FF6B00]/50 hover:shadow-[0_0_20px_rgba(255,107,0,0.08)]"
                >
                  {/* Image */}
                  <div className="relative h-[190px] w-full overflow-hidden bg-[#181818]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/50 group-hover:opacity-100">
                      <button
                        onClick={() => setSelectedImage(item)}
                        className="flex items-center gap-2 rounded-lg bg-[#FF6B00] px-5 py-2.5 text-sm font-medium text-white cursor-pointer transition hover:bg-[#e65f00]"
                      >
                        <FiEye size={16} />
                        Preview
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-4">
                    <div className="relative flex items-center justify-between gap-3">
                      <p className="truncate text-sm font-semibold text-[#F5F5F5]">
                        {item?.title || ""}
                      </p>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpen(open === item._id ? null : item._id);
                        }}
                        className="rounded-full p-1.5 text-[#888] cursor-pointer transition hover:bg-[#FF6B00]/15 hover:text-[#FF8C42]"
                      >
                        <FiMoreVertical />
                      </button>

                      {open === item._id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 top-9 z-50 w-40 overflow-hidden rounded-lg border border-[#303030] bg-[#101010] p-1.5 shadow-xl shadow-black/40"
                        >
                          <button
                            onClick={() => handleCopy(item.img, item._id)}
                            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#ccc] transition hover:bg-[#1d1d1d] hover:text-[#FF8C42] cursor-pointer"
                            title="Copy URL"
                          >
                            {copiedId === item?._id ? (
                              <FiCheck size={16} />
                            ) : (
                              <FiCopy size={16} />
                            )}
                            {copiedId === item?._id ? "Copied" : "Copy URL"}
                          </button>

                          <button
                            onClick={() => {
                              setSelectedImage(item);
                              setOpen(null);
                            }}
                            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#ccc] transition hover:bg-[#1d1d1d] hover:text-[#FF8C42] cursor-pointer"
                          >
                            <FiEye size={16} />
                            View
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 space-y-3 border-t border-[#303030] pt-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#888]">Size</span>
                        <span className="font-medium text-[#ccc]">
                          {imageSize[item._id] || "Calculating..."}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#888]">Date</span>
                        <span className="font-medium text-[#ccc]">
                          {new Date(item.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="mt-5 text-center text-xs text-[#666]">
          GLOBEGREEKS Media Library · Manage your digital assets
        </p>
      </div>

      {/* Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-[#303030] bg-[#101010] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#303030] px-5 py-4">
              <h3 className="truncate pr-4 text-sm font-semibold text-[#F5F5F5]">
                {selectedImage.title}
              </h3>

              <button
                onClick={() => setSelectedImage(null)}
                className="rounded-lg p-2 text-[#888] transition cursor-pointer hover:bg-[#252525] hover:text-white"
              >
                <FiX size={19} />
              </button>
            </div>

            <div className="flex max-h-[65vh] items-center justify-center bg-[#171717] p-3">
              <img
                src={selectedImage.img}
                alt={selectedImage.title}
                className="max-h-[60vh] max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#303030] px-5 py-4">
              <span className="text-sm text-[#999]">
                Size: {imageSize[selectedImage._id] || "Calculating..."}
              </span>

              <div className="flex items-center gap-2">
                {" "}
                <button
                  onClick={() =>
                    handleCopy(selectedImage.img, selectedImage._id)
                  }
                  className="flex items-center gap-2 rounded-lg bg-[#FF6B00] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#e65f00] cursor-pointer"
                  title="Copy URL"
                >
                  {copiedId === selectedImage._id ? (
                    <FiCheck size={16} />
                  ) : (
                    <FiCopy size={16} />
                  )}

                  {copiedId === selectedImage._id ? "Copied" : "Copy URL"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaLibrary;
