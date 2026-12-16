import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../api/axios";
import { toast, Toaster } from "react-hot-toast";

const allowedStatuses = ["Upcoming", "Ongoing", "Completed", "Cancelled"];

const UpdateEvent = ({ currentUser }) => {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("upcoming");
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await apiClient.get(`/events/${eventId}`);
        const event = response.data.data;

        if (!currentUser || currentUser._id !== event.owner._id) {
          toast.error("You are not authorized to update this event.");
          navigate(`/events/${eventId}`);
          return;
        }

        setTitle(event.title);
        setDescription(event.description);
        setDate(event.date ? event.date.split("T")[0] : "");
        setLocation(event.location);
        setStatus(event.status || "upcoming");
        setExistingImages(event.images || []);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to fetch event."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId, currentUser, navigate]);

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

    setUpdating(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("date", date);
      formData.append("location", location);
      formData.append("status", status);

      // Add new images if any
      images.forEach((file) => formData.append("images", file));

      await apiClient.patch(`/events/update/${eventId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Event updated successfully!");
      setTimeout(() => navigate(`/events/${eventId}`), 1000);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Could not update event."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error && !title) {
    return (
      <div className="page-shell min-h-[calc(100vh-4.5rem)] px-5 py-12 sm:px-8">
        <button
          onClick={() => navigate("/events")}
          className="mb-4 rounded-full border border-[#dce5dc] bg-white px-4 py-2 text-sm font-medium text-[#405849]"
        >
          ← Back to Events
        </button>
        <div role="alert" className="rounded-2xl border border-[#f1d5d0] bg-white px-5 py-4 text-sm text-[#a34539]">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell min-h-[calc(100vh-4.5rem)] px-5 py-12 sm:px-8 sm:py-16">
      <Toaster />
      <div className="page-enter mx-auto w-full max-w-3xl rounded-[1.75rem] border border-[#e5ebe4] bg-white p-6 shadow-[0_24px_70px_-45px_rgba(34,74,51,0.3)] sm:p-9">
        <span className="eyebrow">Keep your community in the loop</span>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#1d2b24] sm:text-4xl">
          Update your event
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#748178]">
          Make changes to the event details below.
        </p>

        {error && (
          <div role="alert" className="mt-6 rounded-xl border border-[#f1d5d0] bg-[#fff6f4] px-4 py-3 text-sm text-[#a34539]">
            {error}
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
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="field-control"
              required
              placeholder="Enter event title"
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
              className="field-control min-h-36 resize-y"
              required
              placeholder="Write a detailed event description..."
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
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="field-control"
                required
              />
            </div>
            <div>
              <label htmlFor="location" className="mb-2 block text-sm font-medium text-[#37493e]">
                Location
              </label>
              <input
                id="location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="field-control"
                required
                placeholder="Enter location"
              />
            </div>
          </div>

          <div>
            <label htmlFor="status" className="mb-2 block text-sm font-medium text-[#37493e]">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              id="status"
              className="field-control"
            >
              {allowedStatuses.map((opt) => (
                <option
                  key={opt}
                  value={opt}
                >
                  {opt.charAt(0).toUpperCase() + opt.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {existingImages.length > 0 && (
            <div>
              <label className="mb-2 block text-sm font-medium text-[#37493e]">
                Current Images
              </label>
              <div className="grid grid-cols-3 gap-3">
                {existingImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Event ${idx + 1}`}
                    className="h-24 w-full rounded-xl border border-[#e5ebe4] object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          <div>
            <label htmlFor="images" className="mb-2 block text-sm font-medium text-[#37493e]">
              Upload new images <span className="font-normal text-[#8a968d]">(up to 5; replaces current photos)</span>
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

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate(`/events/${eventId}`)}
              className="min-h-12 flex-1 rounded-full border border-[#dce5dc] bg-white px-4 text-sm font-semibold text-[#405849] transition hover:bg-[#f1f6ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updating}
              className="min-h-12 flex-1 rounded-full bg-[#255b43] px-4 text-sm font-semibold text-white transition hover:bg-[#1d4b37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#255b43] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updating ? "Updating..." : "Update Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateEvent;
