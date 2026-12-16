import React, { useEffect, useState } from "react";
import apiClient from "../api/axios";
import EventCard from "../components/EventCard";
import { FaCalendarAlt } from "react-icons/fa";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await apiClient.get("/events");
        const data = response.data;
        if (Array.isArray(data.data)) {
          setEvents(data.data);
        } else {
          console.log("API did not return any events. Received: ", data.data);
          setEvents([]);
        }
      } catch (err) {
        const errMessage =
          err.response?.data?.message ||
          err.message ||
          "Failed to fetch events!";
        setError(errMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="page-shell min-h-[calc(100vh-4.5rem)] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="page-enter flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Make it matter</span>
            <h1 className="section-title mt-4">Find your next way to help.</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#748178] sm:text-base">
              Explore community events and meet the people making good things
              happen nearby.
            </p>
          </div>
          {!loading && !error && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dfe8de] bg-white/80 px-4 py-2 text-sm text-[#66776a]">
              <FaCalendarAlt aria-hidden="true" size={13} />
              {events.length} {events.length === 1 ? "opportunity" : "opportunities"}
            </span>
          )}
        </div>

        {loading ? (
          <div
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label="Loading events"
            aria-busy="true"
          >
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[1.5rem] border border-[#e5ebe4] bg-white"
              >
                <div className="aspect-[16/10] animate-pulse bg-[#e8eee6]" />
                <div className="space-y-3 p-6">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-[#edf1eb]" />
                  <div className="h-4 w-full animate-pulse rounded bg-[#f0f3ee]" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-[#f0f3ee]" />
                </div>
              </div>
            ))}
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
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#edf4eb] text-[#52785b]">
              <FaCalendarAlt aria-hidden="true" size={20} />
            </span>
            <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[#2c3e32]">
              No events just yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#748178]">
              There aren’t any opportunities to show right now. Check back soon
              for a chance to get involved.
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

export default Events;
