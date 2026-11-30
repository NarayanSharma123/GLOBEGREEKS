import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  FiMap,
  FiGlobe,
  FiFileText,
  FiBookOpen,
  FiCopy,
  FiExternalLink,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertCircle,
  FiClock,
} from "react-icons/fi";

import api from "../../../../utils/api";

const SitemapManagement = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  // Backend API URL
  const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/admin/sitemap/stats`;

  // Fetch Sitemap Statistics
  const fetchSitemapStats = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const res = await api.get(API_URL);

      if (res.data.success) {
        setStats(res.data);
        setError("");

        if (isRefresh) {
          toast.success("Sitemap statistics refreshed successfully!");
        }
      } else {
        const message =
          res.data.message || "Unable to fetch sitemap statistics.";

        setError(message);
        toast.error(message);
      }
    } catch (err) {
      let message = "Failed to load sitemap statistics. Please try again.";

      if (err.response?.status === 401) {
        message = "Session expired. Please login again.";
      } else if (err.response?.status === 403) {
        message = "Access denied. Admin permission required.";
      } else if (err.response?.status === 404) {
        message = "Sitemap statistics endpoint not found.";
      } else {
        message = err.response?.data?.message || err.message || message;
      }

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSitemapStats();
  }, []);

  // Copy Sitemap URL
  const handleCopy = async () => {
    if (!stats?.sitemapUrl) {
      toast.warning("Sitemap URL is not available.");
      return;
    }

    try {
      await navigator.clipboard.writeText(stats.sitemapUrl);

      setCopied(true);
      toast.success("Sitemap URL copied to clipboard!");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      toast.error("Unable to copy sitemap URL. Please try again.");
    }
  };

  // Open Sitemap
  const handleOpenSitemap = () => {
    if (!stats?.sitemapUrl) {
      toast.warning("Sitemap URL is not available.");
      return;
    }

    window.open(stats.sitemapUrl, "_blank", "noopener,noreferrer");
  };

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Statistics Cards
  const statCards = [
    {
      title: "Total URLs",
      value: stats?.totalUrls ?? 0,
      icon: FiGlobe,
      description: "All sitemap URLs",
    },
    {
      title: "Blog URLs",
      value: stats?.blogUrls ?? 0,
      icon: FiBookOpen,
      description: "Dynamic blog pages",
    },
    {
      title: "Static URLs",
      value: stats?.staticUrls ?? 0,
      icon: FiFileText,
      description: "Static website pages",
    },
  ];

  // Loading Screen
  if (loading) {
    return (
      <div className="w-full min-h-[350px] flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-4 border-[#303030] border-t-[#FF8C42] rounded-full animate-spin" />

        <p className="text-sm text-[#888888]">Loading sitemap statistics...</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#FF8C42]/10 border border-[#FF8C42]/20 flex items-center justify-center">
            <FiMap className="text-[#FF8C42] text-2xl" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Sitemap Management
            </h2>

            <p className="text-sm text-[#888888] mt-1">
              Manage and monitor your website sitemap.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => fetchSitemapStats(true)}
          disabled={refreshing}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#303030] bg-[#181818] text-[#F5F5F5] hover:border-[#FF8C42]/50 hover:text-[#FF8C42] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FiRefreshCw className={refreshing ? "animate-spin" : ""} size={16} />

          {refreshing ? "Refreshing..." : "Refresh Statistics"}
        </button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <FiAlertCircle className="text-red-400 text-xl shrink-0 mt-0.5" />

          <div className="flex-1">
            <p className="text-sm font-medium text-red-400">
              Something went wrong
            </p>

            <p className="text-sm text-[#AAAAAA] mt-1">{error}</p>
          </div>

          <button
            type="button"
            onClick={() => fetchSitemapStats(true)}
            className="text-sm text-red-400 hover:text-red-300"
          >
            Retry
          </button>
        </div>
      )}

      {/* SITEMAP STATUS */}
      <div className="bg-[#181818] border border-[#303030] rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FF8C42]/10 flex items-center justify-center">
              <FiGlobe className="text-[#FF8C42] text-xl" />
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">
                Sitemap Status
              </h3>

              <p className="text-sm text-[#888888] mt-1">
                Current sitemap availability
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-2 w-fit px-3 py-2 rounded-lg border ${
              stats?.status === "Available"
                ? "bg-green-500/10 border-green-500/20 text-green-400"
                : "bg-red-500/10 border-red-500/20 text-red-400"
            }`}
          >
            {stats?.status === "Available" ? (
              <FiCheckCircle size={16} />
            ) : (
              <FiAlertCircle size={16} />
            )}

            <span className="text-sm font-medium">
              {stats?.status || "Unavailable"}
            </span>
          </div>
        </div>
      </div>

      {/* SITEMAP URL */}
      <div className="bg-[#181818] border border-[#303030] rounded-xl p-5 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-white">Sitemap URL</h3>

          <p className="text-sm text-[#888888] mt-1">
            Your public XML sitemap URL for search engines.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 min-w-0 bg-[#101010] border border-[#303030] rounded-lg px-4 py-3">
            <p className="text-sm text-[#FF8C42] break-all">
              {stats?.sitemapUrl || "Sitemap URL unavailable"}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!stats?.sitemapUrl}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#252525] border border-[#383838] text-white hover:border-[#FF8C42]/50 hover:text-[#FF8C42] transition-all disabled:opacity-50"
            >
              {copied ? <FiCheckCircle size={16} /> : <FiCopy size={16} />}

              {copied ? "Copied!" : "Copy URL"}
            </button>

            <button
              type="button"
              onClick={handleOpenSitemap}
              disabled={!stats?.sitemapUrl}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FF8C42] text-[#121212] font-semibold hover:bg-[#FF6B00] transition-all disabled:opacity-50"
            >
              <FiExternalLink size={16} />
              Open Sitemap
            </button>
          </div>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {statCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="bg-[#181818] border border-[#303030] rounded-xl p-5 hover:border-[#FF8C42]/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#888888]">{card.title}</p>

                  <h3 className="text-3xl font-bold text-white mt-2">
                    {card.value}
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#FF8C42]/10 flex items-center justify-center">
                  <Icon className="text-[#FF8C42] text-2xl" />
                </div>
              </div>

              <p className="text-xs text-[#777777] mt-4">{card.description}</p>
            </div>
          );
        })}
      </div>

      {/* LAST CHECKED */}
      <div className="bg-[#181818] border border-[#303030] rounded-xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#FF8C42]/10 flex items-center justify-center">
            <FiClock className="text-[#FF8C42] text-xl" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Last Checked</h3>

            <p className="text-sm text-[#888888] mt-1">
              {formatDate(stats?.checkedAt)}
            </p>
          </div>
        </div>
      </div>

      {/* INFORMATION */}
      <div className="bg-[#FF8C42]/5 border border-[#FF8C42]/20 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-[#FF8C42]">About Sitemap</h3>

        <p className="text-sm text-[#AAAAAA] leading-relaxed mt-2">
          Your sitemap is dynamically generated using your website's public
          pages and blog posts. Whenever new blogs are added, their URLs are
          automatically included in the sitemap. Search engines can use this
          sitemap to discover your content.
        </p>
      </div>
    </div>
  );
};

export default SitemapManagement;
