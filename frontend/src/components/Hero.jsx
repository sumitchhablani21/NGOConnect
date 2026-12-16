import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaHeart, FaLeaf, FaUsers } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="page-shell relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-12 lg:pt-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="page-enter max-w-2xl">
          <span className="eyebrow">Good things happen together</span>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-0.06em] text-[#1d2b24] sm:text-6xl lg:text-7xl">
            Find your cause.
            <span className="mt-2 block font-serif italic font-medium text-[#4c8064]">
              Make your impact.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[#68766d] sm:text-lg sm:leading-8">
            Meet the people and local organizations turning compassion into
            action. Find a volunteer event that feels right for you.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#255b43] px-7 text-sm font-semibold text-white shadow-[0_12px_24px_-12px_rgba(37,91,67,0.65)] transition hover:-translate-y-0.5 hover:bg-[#1d4b37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#255b43]"
            >
              Get involved <FaArrowRight aria-hidden="true" size={13} />
            </Link>
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#d8e1d8] bg-white/70 px-7 text-sm font-semibold text-[#31443a] transition hover:border-[#9db6a4] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#255b43]"
            >
              Discover our mission
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-[#68766d]">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f7f8f4] bg-[#dbe8d6] text-[#416d51]">
                <FaLeaf size={12} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f7f8f4] bg-[#f2dfc9] text-[#9a6a3d]">
                <FaHeart size={12} />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#f7f8f4] bg-[#dce7eb] text-[#567c89]">
                <FaUsers size={13} />
              </span>
            </div>
            <span>Every small act adds up.</span>
          </div>
        </div>

        <div className="page-enter relative mx-auto w-full max-w-[34rem] lg:justify-self-end">
          <div className="absolute -right-7 -top-8 h-32 w-32 rounded-full bg-[#e6eedf] blur-2xl sm:-right-10 sm:-top-10 sm:h-48 sm:w-48" />
          <div className="relative overflow-hidden rounded-[2rem] bg-[#dce9d9] p-5 shadow-[0_32px_70px_-38px_rgba(36,73,53,0.55)] sm:p-8">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/40" />
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/40" />
            <div className="relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-[#315d49] p-6 text-white sm:min-h-[25rem] sm:p-9">
              <div className="absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-[#82a879]/50 blur-[1px]" />
              <div className="absolute -right-20 top-14 h-52 w-52 rounded-full bg-[#b7cba3]/35" />
              <div className="relative flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium tracking-wide text-white/90">
                  A little goes a long way
                </span>
                <FaLeaf className="text-[#dce9c8]" aria-hidden="true" />
              </div>
              <div className="relative mt-12 max-w-sm">
                <span className="text-6xl leading-none sm:text-7xl" aria-hidden="true">
                  ✳
                </span>
                <p className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
                  Show up for the place you call home.
                </p>
              </div>
              <div className="relative mt-10 flex items-center justify-between border-t border-white/20 pt-4 text-sm text-white/80">
                <span>People-powered change</span>
                <span aria-hidden="true">01 / 03</span>
              </div>
            </div>
            <div className="relative -mt-7 ml-auto flex w-fit items-center gap-3 rounded-2xl border border-[#e7ece5] bg-white px-4 py-3 shadow-lg sm:mr-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#edf4e9] text-[#497755]">
                <FaHeart aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[#24352b]">
                  Find your people
                </span>
                <span className="block text-xs text-[#7b887e]">
                  Make meaningful connections
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
