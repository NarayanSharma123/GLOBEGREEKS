import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiAtSign,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiGlobe,
  FiMapPin,
  FiLink,
  FiFileText,
  FiPlus,
  FiTrash2,
  FiArrowLeft,
  FiSave,
} from "react-icons/fi";
import { toast } from "react-toastify";
import MainLoader from "../../Loader/MainLoader";
import api from "../../../utils/api";
import BtnLoader from "../../Loader/BtnLoader";

const EditProfile = () => {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState({
    fullname: "",
    username: "",
    email: "",
    bio: "",
    country: "",
    state: "",
    website: "",
    socialLinks: [],
  });

  // Fetch profile data
  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/profile`,
        );
        setUser(res.data);
        console.log("Profile Data:--", res.data);
        toast.success("Successfully fetch your profile data.");
      } catch (error) {
        console.log("Profile error:--", error);
        toast.error("Failed to load profile data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  // Edit Profile Data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      const res = await api.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/profile/edit`,
        {
          fullname: user.fullname,
          username: user.username,
          bio: user.bio,
          country: user.country,
          state: user.state,
          website: user.website,
          socialLinks: user.socialLinks,
        },
      );

      setUser({
        fullname: res.data.user.fullname || "",
        username: res.data.user.username || "",
        email: res.data.user.email || "",
        bio: res.data.user.bio || "",
        country: res.data.user.country || "",
        state: res.data.user.state || "",
        website: res.data.user.website || "",
        socialLinks: res.data.user.socialLinks || [],
      });

      toast.success(res.data.message || "Profile updated successfully.");
      navigate("/profile");

      console.log("Updated User:", res.data.user);
    } catch (error) {
      console.error("Update Profile Error:", error);

      const message = error?.response?.data?.message;

      if (
        message ===
        "This username is already taken. Please choose another username."
      ) {
        toast.error(message);
      } else {
        toast.error(message || "Failed to update profile. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: name === "bio" ? value.slice(0, 500) : value,
    }));
  };

  const handleSocialChange = (index, field, value) => {
    setUser((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addSocialLink = () => {
    setUser((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, { title: "", link: "" }],
    }));
  };

  const removeSocialLink = (index) => {
    setUser((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index),
    }));
  };

  if (loading) {
    return <MainLoader />;
  }

  const inputClass =
    "w-full rounded-xl border border-[#303030] bg-[#141A22] px-4 py-3 text-sm text-[#F5F5F5] outline-none transition placeholder:text-[#666F7B] focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/10";

  const readOnlyClass =
    "w-full rounded-xl border border-[#252B33] bg-[#0D1219] px-4 py-3 text-sm text-[#858585] outline-none cursor-not-allowed";

  const labelClass = "mb-2 block text-sm font-semibold text-[#D4D4D4]";

  const sectionClass =
    "rounded-2xl border border-[#252B33] bg-[#10151C] p-5 sm:p-7";

  return (
    <main className="min-h-screen bg-[#0B0F14] px-4 py-10 text-[#F5F5F5] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/profile"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#858585] transition hover:text-[#FF8C42]"
          >
            <FiArrowLeft />
            Back to Profile
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Edit Profile
              </h1>

              <p className="mt-2 text-sm text-[#858585]">
                Update your personal information and manage your profile.
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#48251C] bg-[#251714] text-xl text-[#FF8C42]">
              <FiUser />
            </div>
          </div>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Personal Information */}
          <section className={sectionClass}>
            <div className="mb-6 flex items-center gap-3 border-b border-[#252B33] pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-lg text-[#FF8C42]">
                <FiUser />
              </div>

              <div>
                <h2 className="font-bold">Personal Information</h2>
                <p className="mt-1 text-xs text-[#858585]">
                  Your basic account details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label className={labelClass}>
                  Full Name <span className="text-[#FF6B00]">*</span>
                </label>

                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777F8A]" />

                  <input
                    type="text"
                    name="fullname"
                    value={user.fullname}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className={labelClass}>
                  Username <span className="text-[#FF6B00]">*</span>
                </label>

                <div className="relative">
                  <FiAtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777F8A]" />

                  <input
                    type="text"
                    name="username"
                    value={user.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    className={`${inputClass} pl-11`}
                    required
                  />
                </div>
              </div>

              {/* Email - Read Only */}
              <div>
                <label className={labelClass}>
                  Email Address <span className="text-[#FF6B00]">*</span>
                </label>

                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777F8A]" />

                  <input
                    type="email"
                    name="email"
                    value={user.email}
                    readOnly
                    placeholder="Your registered email"
                    className={`${readOnlyClass} pl-11`}
                  />
                </div>

                <p className="mt-2 text-xs text-[#666F7B]">
                  Your registered email address cannot be changed.
                </p>
              </div>
            </div>
          </section>

          {/* About Me */}
          <section className={sectionClass}>
            <div className="mb-6 flex items-center gap-3 border-b border-[#252B33] pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-lg text-[#FF8C42]">
                <FiFileText />
              </div>

              <div>
                <h2 className="font-bold">About Me</h2>
                <p className="mt-1 text-xs text-[#858585]">
                  Tell others a little about yourself.
                </p>
              </div>
            </div>

            <div>
              <label className={labelClass}>Bio</label>

              <textarea
                name="bio"
                value={user.bio}
                onChange={handleChange}
                placeholder="Write something about yourself..."
                rows={5}
                maxLength={500}
                className={`${inputClass} resize-none leading-6`}
              />

              <div className="mt-2 flex justify-end">
                <span className="text-xs text-[#858585]">
                  {user.bio.length}/500 characters
                </span>
              </div>
            </div>
          </section>

          {/* Location & Website */}
          <section className={sectionClass}>
            <div className="mb-6 flex items-center gap-3 border-b border-[#252B33] pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-lg text-[#FF8C42]">
                <FiGlobe />
              </div>

              <div>
                <h2 className="font-bold">Location & Website</h2>
                <p className="mt-1 text-xs text-[#858585]">
                  Add your location and personal website.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Country</label>

                <div className="relative">
                  <FiGlobe className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777F8A]" />

                  <input
                    type="text"
                    name="country"
                    value={user.country}
                    onChange={handleChange}
                    placeholder="Enter country"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>State</label>

                <div className="relative">
                  <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777F8A]" />

                  <input
                    type="text"
                    name="state"
                    value={user.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Website</label>

                <div className="relative">
                  <FiLink className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777F8A]" />

                  <input
                    type="url"
                    name="website"
                    value={user.website}
                    onChange={handleChange}
                    placeholder="https://yourwebsite.com"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Social Links */}
          <section className={sectionClass}>
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#252B33] pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6B00]/10 text-lg text-[#FF8C42]">
                  <FiLink />
                </div>

                <div>
                  <h2 className="font-bold">Social Links</h2>
                  <p className="mt-1 text-xs text-[#858585]">
                    Connect your social profiles.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={addSocialLink}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#48251C] bg-[#251714] px-4 py-2 text-xs font-semibold text-[#FF8C42] transition hover:border-[#FF6B00] hover:bg-[#FF6B00]/10"
              >
                <FiPlus />
                Add Social Link
              </button>
            </div>

            {user.socialLinks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#303030] bg-[#141A22]/50 px-4 py-8 text-center">
                <FiLink className="mx-auto mb-3 text-2xl text-[#626B76]" />

                <p className="text-sm font-medium text-[#B3B3B3]">
                  No social links added yet
                </p>

                <p className="mt-1 text-xs text-[#666F7B]">
                  Add your social profiles to connect with others.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {user.socialLinks.map((social, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#303030] bg-[#141A22] p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#D4D4D4]">
                        Social Link {index + 1}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeSocialLink(index)}
                        aria-label="Remove social link"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#858585] transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelClass}>Platform / Title</label>

                        <input
                          type="text"
                          value={social.title}
                          onChange={(e) =>
                            handleSocialChange(index, "title", e.target.value)
                          }
                          placeholder="e.g. LinkedIn"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Profile URL</label>

                        <input
                          type="url"
                          value={social.link}
                          onChange={(e) =>
                            handleSocialChange(index, "link", e.target.value)
                          }
                          placeholder="https://..."
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Form Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#252B33] pt-6 sm:flex-row sm:justify-end">
            <Link
              to="/profile"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#303030] bg-[#141A22] px-6 py-3 text-sm font-semibold text-[#B3B3B3] transition hover:border-[#555] hover:text-white"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#FF8C42] active:scale-[0.98]"
            >
              {isSubmitting ? (
                <BtnLoader />
              ) : (
                <>
                  <FiSave /> Save Changes
                </>
              )}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-xs text-[#626B76]">
          Your personal information is used to manage your GLOBEGREEKS account.
        </p>
      </div>
    </main>
  );
};

export default EditProfile;
