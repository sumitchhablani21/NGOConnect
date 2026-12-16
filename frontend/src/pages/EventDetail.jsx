import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast, Toaster } from "react-hot-toast";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUser,
  FaUsers,
} from "react-icons/fa";
import apiClient from "../api/axios";

const EventDetail = ({ currentUser }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await apiClient.get(`/events/${id}`);
        setEvent(response.data.data);
        setError("");
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || "Failed to fetch event!"
        );
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    try {
      setRegistering(true);
      setError("");
      setSuccess("");

      await apiClient.post(`/events/${id}/register`);
      setSuccess("Registration successful!");

      const response = await apiClient.get(`/events/${id}`);
      setEvent(response.data.data);
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Could not register!";

      toast.error(
        message === "You are already registered as a volunteer for this event."
          ? "You are already registered in this event."
          : message,
        { position: "bottom-right" }
      );
    } finally {
      setRegistering(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      setDeleting(true);
      await apiClient.delete(`/events/delete/${id}`);
      toast.success("Event deleted!", { position: "bottom-right" });
      setTimeout(() => navigate("/events"), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete event.", {
        position: "bottom-right",
      });
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-shell flex min-h-[calc(100vh-4.5rem)] items-center justify-center">
        <span
          className="h-10 w-10 animate-spin rounded-full border-2 border-[#dbe7db] border-t-[#4d8060]"
          aria-label="Loading event"
          role="status"
        />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="page-shell min-h-[calc(100vh-4.5rem)] px-5 py-12 sm:px-8">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#617267] transition hover:text-[#255b43]"
        >
          <FaArrowLeft aria-hidden="true" size={12} />
          Back to events
        </Link>
        <div
          role="alert"
          className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#f1d5d0] bg-white px-5 py-4 text-sm text-[#a34539]"
        >
          {error || "Event not found"}
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell min-h-[calc(100vh-4.5rem)] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <Toaster
        toastOptions={{
          style: {
            border: "1px solid #e5ebe4",
            borderRadius: "14px",
            color: "#24352b",
            background: "#fff",
          },
        }}
      />
      <div className="page-enter mx-auto max-w-6xl">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#617267] transition hover:text-[#255b43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b7655]"
        >
          <FaArrowLeft aria-hidden="true" size={12} />
          All events
        </Link>

        <div className="mt-7 overflow-hidden rounded-[1.75rem] border border-[#e5ebe4] bg-white shadow-[0_24px_70px_-45px_rgba(34,74,51,0.3)]">
          {event.images?.length > 0 && (
            <div
              className={`grid gap-2 bg-[#eef3ec] p-2 sm:gap-3 sm:p-3 ${
                event.images.length === 1
                  ? "grid-cols-1"
                  : event.images.length === 2
                    ? "grid-cols-2"
                    : "grid-cols-2 sm:grid-cols-3"
              }`}
            >
              {event.images.map((image, index) => (
                <div
                  key={image}
                  className={`overflow-hidden rounded-xl bg-[#e6ece4] ${
                    index === 0 && event.images.length > 2
                      ? "col-span-2 row-span-2 aspect-[4/3] sm:col-span-2 sm:aspect-[16/10]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${event.title} — photo ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_19rem] lg:gap-12 lg:p-10">
            <div>
              <span className="eyebrow">Community event</span>
              <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.05em] text-[#1d2b24] sm:text-4xl">
                {event.title}
              </h1>
              <p className="mt-5 whitespace-pre-line text-base leading-7 text-[#68766d]">
                {event.description}
              </p>

              {success && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#cfe3d0] bg-[#f1f8ef] px-4 py-3 text-sm text-[#326242]"
                >
                  {success}
                </div>
              )}

              <div className="mt-8 border-t border-[#edf0eb] pt-6">
                <h2 className="text-sm font-semibold text-[#31443a]">
                  Hosted by
                </h2>
                {event.owner?._id ? (
                  <Link
                    to={`/events/owner/${event.owner._id}`}
                    className="mt-3 inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b7655]"
                  >
                    {event.owner.avatar ? (
                      <img
                        src={event.owner.avatar}
                        alt=""
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#eef4eb] text-[#759079]">
                        <FaUser aria-hidden="true" size={14} />
                      </span>
                    )}
                    <span className="text-sm font-medium text-[#45634d]">
                      {event.owner.fullName || "Community organizer"}
                    </span>
                  </Link>
                ) : (
                  <p className="mt-3 text-sm text-[#748178]">
                    Community organizer
                  </p>
                )}
              </div>
            </div>

            <aside className="h-fit rounded-2xl bg-[#f7f9f5] p-5 sm:p-6">
              <h2 className="text-sm font-semibold text-[#31443a]">
                Event details
              </h2>
              <dl className="mt-5 space-y-5">
                <div className="flex items-start gap-3">
                  <FaCalendarAlt
                    className="mt-1 shrink-0 text-[#65866c]"
                    aria-hidden="true"
                    size={14}
                  />
                  <div>
                    <dt className="text-xs text-[#88948a]">Date</dt>
                    <dd className="mt-1 text-sm font-medium text-[#384b3e]">
                      {event.date
                        ? new Date(event.date).toLocaleDateString(undefined, {
                            weekday: "long",
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "To be announced"}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt
                    className="mt-1 shrink-0 text-[#65866c]"
                    aria-hidden="true"
                    size={14}
                  />
                  <div>
                    <dt className="text-xs text-[#88948a]">Location</dt>
                    <dd className="mt-1 text-sm font-medium text-[#384b3e]">
                      {event.location}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaUsers
                    className="mt-1 shrink-0 text-[#65866c]"
                    aria-hidden="true"
                    size={14}
                  />
                  <div>
                    <dt className="text-xs text-[#88948a]">Volunteers</dt>
                    <dd className="mt-1 text-sm font-medium text-[#384b3e]">
                      {event.volunteers?.length ?? 0} registered
                    </dd>
                  </div>
                </div>
                {event.status && (
                  <div className="border-t border-[#e5ebe3] pt-4">
                    <dt className="text-xs text-[#88948a]">Status</dt>
                    <dd className="mt-2 inline-flex rounded-full bg-[#e6f0e4] px-3 py-1 text-xs font-semibold capitalize text-[#3d7655]">
                      {event.status}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-col gap-2">
                <button
                  onClick={handleRegister}
                  disabled={registering}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#255b43] px-4 text-sm font-semibold text-white transition hover:bg-[#1d4b37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#255b43] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {registering ? "Registering..." : "Register as a volunteer"}
                </button>

                {currentUser &&
                  event.owner &&
                  currentUser._id === event.owner._id && (
                    <>
                      <button
                        onClick={() => navigate(`/events/update/${id}`)}
                        className="min-h-10 rounded-full border border-[#dce5dc] bg-white px-4 text-sm font-semibold text-[#405849] transition hover:bg-[#f1f6ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
                      >
                        Update event
                      </button>
                      <button
                        onClick={handleDelete}
                        disabled={deleting}
                        className="min-h-10 rounded-full px-4 text-sm font-semibold text-[#a34539] transition hover:bg-[#fff3f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b34d40] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {deleting ? "Deleting..." : "Delete event"}
                      </button>
                    </>
                  )}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
