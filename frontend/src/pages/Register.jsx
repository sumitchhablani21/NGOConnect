import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "../api/axios";
import { FaCamera, FaLeaf, FaUser } from "react-icons/fa";
import { useAuth } from "../context/AuthContext.jsx";

const Register = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (currentUser) {
      navigate("/events");
    }
  }, [currentUser, navigate]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    contactNo: "",
    role: "user",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imageFileUrl, setImageFileUrl] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (imageFile) {
      const newUrl = URL.createObjectURL(imageFile);
      setImageFileUrl(newUrl);
      return () => URL.revokeObjectURL(newUrl);
    }
  }, [imageFile]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImageFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const registrationData = new FormData();
      for (const key in formData) {
        registrationData.append(key, formData[key]);
      }

      if (imageFile) {
        registrationData.append("avatar", imageFile);
      }

      await apiClient.post("/users/register", registrationData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell flex min-h-[calc(100vh-4.5rem)] items-center justify-center px-5 py-12 sm:px-8">
      <div className="page-enter w-full max-w-[34rem]">
        <div className="mb-7 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#e6f0e4] text-[#3d7655]">
            <FaLeaf aria-hidden="true" size={18} />
          </span>
          <p className="eyebrow mt-6 justify-center">Join the community</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#1d2b24] sm:text-4xl">
            Create your account.
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#748178]">
            A few details are all it takes to get started.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-[#e7ece5] bg-white p-6 shadow-[0_24px_70px_-45px_rgba(34,74,51,0.35)] sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col items-center pb-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
                ref={fileInputRef}
                aria-label="Upload profile picture"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="group relative grid h-20 w-20 place-items-center overflow-hidden rounded-full border-2 border-dashed border-[#cbd9cc] bg-[#f3f7f1] text-[#76917b] transition hover:border-[#6f9a78] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b7655]"
                aria-label={
                  imageFileUrl
                    ? "Change profile picture"
                    : "Choose profile picture"
                }
              >
                {imageFileUrl ? (
                  <img
                    src={imageFileUrl}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FaUser aria-hidden="true" size={25} />
                )}
                <span className="absolute bottom-0 right-0 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#255b43] text-white">
                  <FaCamera aria-hidden="true" size={11} />
                </span>
              </button>
              <p className="mt-2 text-xs text-[#87948a]">
                Profile picture · optional
              </p>
            </div>

            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-[#37493e]"
              >
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={formData.fullName}
                onChange={handleChange}
                className="field-control"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#37493e]"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className="field-control"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contactNo"
                  className="mb-2 block text-sm font-medium text-[#37493e]"
                >
                  Contact number
                </label>
                <input
                  id="contactNo"
                  name="contactNo"
                  type="tel"
                  autoComplete="tel"
                  value={formData.contactNo}
                  onChange={handleChange}
                  className="field-control"
                  placeholder="Your phone number"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="role"
                  className="mb-2 block text-sm font-medium text-[#37493e]"
                >
                  I’m here as a
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="field-control"
                >
                  <option value="user">Volunteer</option>
                  <option value="admin">Organization</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#37493e]"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                className="field-control"
                placeholder="Create a password"
                required
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#f1d5d0] bg-[#fff6f4] px-4 py-3 text-sm text-[#a34539]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#255b43] px-5 text-sm font-semibold text-white transition hover:bg-[#1d4b37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#255b43] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating your account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#748178]">
            Already a member?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#367151] underline decoration-[#bed4c1] underline-offset-4 transition hover:text-[#214f39]"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
