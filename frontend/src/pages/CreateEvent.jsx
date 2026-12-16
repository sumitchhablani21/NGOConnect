import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/axios";

const CreateEvent = ({ currentUser }) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="page-shell flex min-h-[calc(100vh-4.5rem)] items-center justify-center px-5">
        <span className="rounded-2xl border border-[#f1d5d0] bg-white px-6 py-4 font-medium text-[#a34539] shadow-sm">
          Access denied: admin only
        </span>
      </div>
    );
  }

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      setError("You can upload a maximum of 5 images.");
      return;
    }
    setImages(files);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !date || !location.trim()) {
      setError("All fields are required!");
      return;
    }
    if (images.length > 5) {
      setError("Maximum of 5 images allowed.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("date", date);
      formData.append("location", location);
      images.forEach((file) => formData.append("images", file));

      await apiClient.post("/events/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess("Event created successfully!");
      setTimeout(() => navigate("/events"), 1200);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Could not create event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell min-h-[calc(100vh-4.5rem)] px-5 py-12 sm:px-8 sm:py-16">
      <div className="page-enter mx-auto w-full max-w-3xl rounded-[1.75rem] border border-[#e5ebe4] bg-white p-6 shadow-[0_24px_70px_-45px_rgba(34,74,51,0.3)] sm:p-9">
        <span className="eyebrow">Bring people together</span>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#1d2b24] sm:text-4xl">
          Create an event
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#748178]">
          Share the details and invite your community to make an impact.
        </p>

        {error && (
          <div role="alert" className="mt-6 rounded-xl border border-[#f1d5d0] bg-[#fff6f4] px-4 py-3 text-sm text-[#a34539]">
            {error}
          </div>
        )}
        {success && (
          <div role="status" className="mt-6 rounded-xl border border-[#cfe3d0] bg-[#f1f8ef] px-4 py-3 text-sm text-[#326242]">
            {success}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
          className="mt-7 space-y-5"
        >
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-medium text-[#37493e]">
              Title
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="field-control"
              placeholder="e.g. Community garden clean-up"
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium text-[#37493e]">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              id="description"
              required
              className="field-control min-h-36 resize-y"
              placeholder="What will volunteers do? What should they know before they arrive?"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className="mb-2 block text-sm font-medium text-[#37493e]">
                Date
              </label>
              <input
                id="date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="field-control"
              />
            </div>
            <div>
              <label htmlFor="location" className="mb-2 block text-sm font-medium text-[#37493e]">
                Location
              </label>
              <input
                id="location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="field-control"
                placeholder="Neighborhood, city"
              />
            </div>
          </div>

          <div>
            <label htmlFor="images" className="mb-2 block text-sm font-medium text-[#37493e]">
              Event photos <span className="font-normal text-[#8a968d]">(up to 5)</span>
            </label>
            <input
              id="images"
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              className="block w-full cursor-pointer rounded-xl border border-dashed border-[#cbd9cc] bg-[#f8faf6] p-3 text-sm text-[#68766d] file:mr-4 file:rounded-full file:border-0 file:bg-[#e6f0e4] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#3d7655] hover:border-[#8db294] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
            />
            {images.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {images.map((img, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-[#edf4eb] px-3 py-1.5 text-xs text-[#4c6d53]"
                  >
                    {img.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#255b43] px-5 text-sm font-semibold text-white transition hover:bg-[#1d4b37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#255b43] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Event..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
