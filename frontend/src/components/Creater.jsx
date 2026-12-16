import React from "react";

const Creator = () => {
  return (
    <section id="creator" className="page-shell px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
        <div className="relative mx-auto w-full max-w-[19rem]">
          <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-[#dfead8]" />
          <div className="relative overflow-hidden rounded-[2rem] border-[10px] border-white bg-[#e7eee4] shadow-[0_24px_50px_-28px_rgba(29,75,52,0.5)]">
            <img
              src="/sumit.png"
              alt="Sumit Chhablani"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
          <span className="absolute -bottom-4 -right-3 rounded-full border border-[#e5ebe3] bg-white px-4 py-2 text-xs font-medium text-[#55705d] shadow-sm">
            Built with purpose
          </span>
        </div>
        <div>
          <span className="eyebrow">A note from the creator</span>
          <h2 className="section-title mt-5">Made for people who care.</h2>
          <blockquote className="mt-6 max-w-2xl font-serif text-xl leading-8 text-[#64736a] sm:text-2xl sm:leading-9">
            “I built NGO Connect to bring our volunteer community together in
            one digital space. I hope it makes communication smoother,
            collaboration stronger, and our impact greater.”
          </blockquote>
          <div className="mt-8 border-t border-[#dfe7dd] pt-5">
            <p className="font-semibold text-[#28392f]">Sumit Chhablani</p>
            <p className="mt-1 text-sm text-[#7b887e]">
              Full Stack Developer · IIT (ISM) Dhanbad
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Creator;
