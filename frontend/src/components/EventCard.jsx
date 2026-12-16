import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt, FaMapMarkerAlt, FaUser } from "react-icons/fa";

const EventCard = ({ event }) => {
  const eventDate = event.date
    ? new Date(event.date).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Date to be announced";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#e5ebe4] bg-white shadow-[0_8px_24px_-20px_rgba(29,63,43,0.35)] transition duration-300 hover:-translate-y-1 hover:border-[#c5d8c8] hover:shadow-[0_22px_42px_-28px_rgba(29,63,43,0.35)]">
      <Link
        to={`/events/${event._id}`}
        className="block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#3b7655]"
        aria-label={`View ${event.title}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#edf2ea]">
          {event.images?.length > 0 ? (
            <img
              src={event.images[0]}
              alt={event.title || "Event"}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_70%_35%,#dcebd7_0,transparent_35%),linear-gradient(135deg,#edf3e9,#e4ece2)] text-[#79947d]">
              <span className="text-center">
                <FaCalendarAlt className="mx-auto mb-2" aria-hidden="true" size={22} />
                <span className="text-xs font-medium">A chance to do good</span>
              </span>
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#3c684a] shadow-sm backdrop-blur">
            {eventDate}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Link
          to={`/events/${event._id}`}
          className="text-lg font-semibold leading-snug tracking-[-0.03em] text-[#24352b] transition hover:text-[#397452] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
        >
          {event.title}
        </Link>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-[#748178]">
          {event.description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm text-[#69776e]">
          <FaMapMarkerAlt className="shrink-0 text-[#78927c]" aria-hidden="true" size={13} />
          <span className="truncate">{event.location || "Location to be announced"}</span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-[#edf0eb] pt-4 mt-5">
          {event.owner?._id ? (
            <Link
              to={`/events/owner/${event.owner._id}`}
              className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
            >
              {event.owner.avatar ? (
                <img
                  src={event.owner.avatar}
                  alt=""
                  className="h-8 w-8 shrink-0 rounded-full object-cover"
                  loading="lazy"
                />
              ) : (
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eef4eb] text-[#759079]">
                  <FaUser aria-hidden="true" size={12} />
                </span>
              )}
              <span className="truncate text-xs font-medium text-[#68766d] transition hover:text-[#315d49]">
                {event.owner.fullName || "Community organizer"}
              </span>
            </Link>
          ) : (
            <span className="flex items-center gap-2 text-xs text-[#87948a]">
              <FaUser aria-hidden="true" size={12} />
              Community organizer
            </span>
          )}
          <Link
            to={`/events/${event._id}`}
            aria-label={`View details for ${event.title}`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f0f5ee] text-[#467052] transition group-hover:bg-[#255b43] group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
          >
            <FaArrowRight aria-hidden="true" size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
