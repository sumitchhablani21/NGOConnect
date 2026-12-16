import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import apiClient from "../api/axios";
import EventCard from "../components/EventCard";
import { FaArrowLeft, FaCalendarAlt } from "react-icons/fa";

const OwnerEvents = () => {
  const { ownerId } = useParams();
  const [events, setEvents] = useState([]);
  const [ownerName, setOwnerName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await apiClient.get(`/events/owner/${ownerId}`);
        const fetchedEvents = response.data?.data || [];
        setEvents(fetchedEvents);

        if (fetchedEvents.length > 0 && fetchedEvents[0].owner?.fullName) {
          setOwnerName(fetchedEvents[0].owner.fullName);
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to fetch events!"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [ownerId]);

  return (
    <div className="page-shell min-h-[calc(100vh-4.5rem)] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#617267] transition hover:text-[#255b43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b7655]"
        >
          <FaArrowLeft aria-hidden="true" size={12} />
          All events
        </Link>

        <div className="mt-8">
          <span className="eyebrow">From the community</span>
          <h1 className="section-title mt-4">
            {ownerName ? `Events by ${ownerName}` : "Community events"}
          </h1>
          {!loading && !error && (
            <p className="mt-3 flex items-center gap-2 text-sm text-[#748178]">
              <FaCalendarAlt aria-hidden="true" size={13} />
              {events.length} {events.length === 1 ? "event" : "events"}
            </p>
          )}
        </div>

        {loading ? (
          <div
            className="mt-12 flex min-h-48 items-center justify-center"
            aria-label="Loading events"
            aria-busy="true"
          >
            <span className="h-9 w-9 animate-spin rounded-full border-2 border-[#dbe7db] border-t-[#4d8060]" />
          </div>
        ) : error ? (
          <div
            role="alert"
            className="mt-10 rounded-2xl border border-[#f1d5d0] bg-white px-5 py-4 text-sm text-[#a34539]"
          >
            {error}
          </div>
        ) : events.length === 0 ? (
          <div className="mt-12 rounded-[1.75rem] border border-dashed border-[#d8e3d7] bg-white/65 px-6 py-14 text-center">
            <h2 className="text-xl font-semibold text-[#2c3e32]">
              No events to show
            </h2>
            <p className="mt-2 text-sm text-[#748178]">
              This organizer hasn’t shared any events yet.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerEvents;
