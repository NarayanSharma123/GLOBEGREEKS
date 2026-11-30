import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  FiFileText,
  FiRefreshCw,
  FiSave,
  FiCopy,
  FiExternalLink,
  FiCheckCircle,
  FiAlertCircle,
  FiEye,
  FiRotateCcw,
  FiClock,
} from "react-icons/fi";

import api from "../../../../utils/api";

const RobotsManagement = () => {
  const [rules, setRules] = useState("");
  const [originalRules, setOriginalRules] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);
  const [sitemapUrl, setSitemapUrl] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);

  const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api/admin/robots`;

  const ROBOTS_URL = `${import.meta.env.VITE_BACKEND_URL}/robots.txt`;

  // Fetch Robots Settings
  const fetchRobotsSettings = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const res = await api.get(API_URL);

      if (res.data.success) {
        setRules(res.data.rules || "");
        setOriginalRules(res.data.rules || "");
        setUpdatedAt(res.data.updatedAt || null);
        setSitemapUrl(res.data.sitemapUrl || "");

        if (isRefresh) {
          toast.success("Robots.txt settings refreshed successfully!");
        }
      } else {
        toast.error(res.data.message || "Unable to fetch Robots.txt settings.");
      }
    } catch (err) {
      let message = "Failed to load Robots.txt settings. Please try again.";

      if (err.response?.status === 401) {
        message = "Session expired. Please login again.";
      } else if (err.response?.status === 403) {
        message = "Access denied. Admin permission required.";
      } else {
        message = err.response?.data?.message || err.message || message;
      }

      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial Fetch
  useEffect(() => {
    fetchRobotsSettings();
  }, []);

  // Save Robots Settings
  const handleSave = async () => {
    if (!rules.trim()) {
      toast.warning("Robots.txt content cannot be empty.");
      return;
    }

    if (rules.length > 20000) {
      toast.warning("Robots.txt content cannot exceed 20,000 characters.");
      return;
    }

    if (!window.confirm("Are you sure you want to save Robots.txt changes?")) {
      return;
    }

    try {
      setSaving(true);

      const res = await api.put(API_URL, { rules });

      if (res.data.success) {
        setRules(res.data.rules || "");
        setOriginalRules(res.data.rules || "");
        setUpdatedAt(res.data.updatedAt || null);
        setSitemapUrl(res.data.sitemapUrl || "");

        toast.success(res.data.message || "Robots.txt updated successfully!");
      } else {
        toast.error(res.data.message || "Unable to save Robots.txt settings.");
      }
    } catch (err) {
      let message = "Failed to update Robots.txt. Please try again.";

      if (err.response?.status === 401) {
        message = "Session expired. Please login again.";
      } else if (err.response?.status === 403) {
        message = "Access denied. Admin permission required.";
      } else {
        message = err.response?.data?.message || err.message || message;
      }

      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  // Reset to Original
  const handleReset = () => {
    if (!window.confirm("Discard all unsaved changes?")) {
      return;
    }

    setRules(originalRules);

    toast.info("Unsaved changes have been discarded.");
  };

  // Copy Content
  const handleCopy = async () => {
    if (!rules.trim()) {
      toast.warning("No Robots.txt content available to copy.");
      return;
    }

    try {
      await navigator.clipboard.writeText(rules);

      setCopied(true);
      toast.success("Robots.txt content copied successfully!");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error("Unable to copy Robots.txt content. Please try again.");
    }
  };

  // Open Public Robots.txt
  const handleOpen = () => {
    window.open(ROBOTS_URL, "_blank", "noopener,noreferrer");
  };

  // Format Date
  const formatDate = (date) => {
    if (!date) return "Not updated yet";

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

  const hasChanges = rules !== originalRules;

  // Loading
  if (loading) {
    return (
      <div className="w-full min-h-[350px] flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-4 border-[#303030] border-t-[#FF8C42] rounded-full animate-spin" />

        <p className="text-sm text-[#888888]">Loading Robots.txt settings...</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#FF8C42]/10 border border-[#FF8C42]/20 flex items-center justify-center">
            <FiFileText className="text-[#FF8C42] text-2xl" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Robots.txt Management
            </h2>

            <p className="text-sm text-[#888888] mt-1">
              Manage search engine crawler permissions.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => fetchRobotsSettings(true)}
            disabled={refreshing}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#303030] bg-[#181818] text-white hover:text-[#FF8C42] transition-all disabled:opacity-50"
          >
            <FiRefreshCw className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleOpen}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF8C42] text-[#121212] font-semibold hover:bg-[#FF6B00] transition-all"
          >
            <FiExternalLink />
            Open
          </button>
        </div>
      </div>

      {/* STATUS */}
      <div className="bg-[#181818] border border-[#303030] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="font-semibold text-white">Robots.txt Status</h3>

          <p className="text-sm text-[#888888] mt-1">
            Public crawler instructions
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 w-fit rounded-lg bg-green-500/10 border border-green-500/20 text-green-400">
          <FiCheckCircle />
          <span className="text-sm font-medium">Configured</span>
        </div>
      </div>

      {/* EDITOR */}
      <div className="bg-[#181818] border border-[#303030] rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="font-semibold text-white">Robots.txt Editor</h3>

            <p className="text-sm text-[#888888] mt-1">
              Edit the crawler rules for your website.
            </p>
          </div>

          <span className="text-xs text-[#888888]">
            {rules.length} / 20000 characters
          </span>
        </div>

        <textarea
          value={rules}
          onChange={(e) => {
            setRules(e.target.value);
          }}
          spellCheck={false}
          placeholder="Enter your Robots.txt rules..."
          className="w-full min-h-[280px] resize-y bg-[#101010] border border-[#303030] rounded-xl p-4 text-sm text-[#F5F5F5] font-mono leading-7 outline-none focus:border-[#FF8C42] transition-all"
        />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!rules}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#252525] border border-[#383838] text-white hover:text-[#FF8C42] transition-all disabled:opacity-50"
            >
              {copied ? <FiCheckCircle /> : <FiCopy />}
              {copied ? "Copied!" : "Copy Content"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={!hasChanges}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#252525] border border-[#383838] text-[#AAAAAA] hover:text-white transition-all disabled:opacity-50"
            >
              <FiRotateCcw />
              Discard Changes
            </button>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !hasChanges}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF8C42] text-[#121212] font-semibold hover:bg-[#FF6B00] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiSave />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* PREVIEW */}
      <div className="bg-[#181818] border border-[#303030] rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <FiEye className="text-[#FF8C42] text-xl" />

          <h3 className="font-semibold text-white">Robots.txt Preview</h3>
        </div>

        <div className="bg-[#101010] border border-[#303030] rounded-lg p-4 overflow-x-auto">
          <pre className="text-sm text-[#FFB477] font-mono leading-7 whitespace-pre-wrap break-words">
            {rules}
            {"\n\n"}
            {sitemapUrl ? `Sitemap: ${sitemapUrl}` : ""}
          </pre>
        </div>

        <p className="text-xs text-[#777777]">
          Sitemap directive is automatically generated by the backend.
        </p>
      </div>

      {/* LAST UPDATED */}
      <div className="bg-[#181818] border border-[#303030] rounded-xl p-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#FF8C42]/10 flex items-center justify-center">
          <FiClock className="text-[#FF8C42] text-xl" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">Last Updated</h3>

          <p className="text-sm text-[#888888] mt-1">{formatDate(updatedAt)}</p>
        </div>
      </div>

      {/* INFORMATION */}
      <div className="bg-[#FF8C42]/5 border border-[#FF8C42]/20 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-[#FF8C42]">
          About Robots.txt
        </h3>

        <p className="text-sm text-[#AAAAAA] leading-relaxed mt-2">
          Robots.txt tells search engine crawlers which parts of your website
          they can access. These rules do not provide security or prevent users
          from opening restricted pages.
        </p>
      </div>
    </div>
  );
};

export default RobotsManagement;
