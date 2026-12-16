import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return setError("Please fill all the fields.");
    }

    setLoading(true);
    setError("");

    try {
      await login(formData);
      navigate("/events");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Invalid Credentials";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) navigate("/events");
  }, [currentUser, navigate]);

  return (
    <div className="page-shell flex min-h-[calc(100vh-4.5rem)] items-center justify-center px-5 py-14 sm:px-8">
      <div className="page-enter w-full max-w-[28rem]">
        <div className="mb-7 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#e6f0e4] text-[#3d7655]">
            <FaLeaf aria-hidden="true" size={18} />
          </span>
          <p className="eyebrow mt-6 justify-center">Welcome back</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#1d2b24] sm:text-4xl">
            Good to see you again.
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#748178]">
            Sign in to find your next way to make a difference.
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-[#e7ece5] bg-white p-6 shadow-[0_24px_70px_-45px_rgba(34,74,51,0.35)] sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-5">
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
                required
                value={formData.email}
                onChange={handleChange}
                className="field-control"
                placeholder="you@example.com"
              />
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
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="field-control"
                placeholder="Enter your password"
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
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#748178]">
            New to NGO Connect?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#367151] underline decoration-[#bed4c1] underline-offset-4 transition hover:text-[#214f39]"
            >
              Create an account
            </Link>
          </p>
        </div>
        <p className="mt-6 text-center text-xs text-[#8a968d]">
          Together, we can make a real difference.
        </p>
      </div>
    </div>
  );
};

export default Login;
