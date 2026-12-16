import React from "react";
import { FaArrowRight, FaCalendarAlt, FaHandsHelping, FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";

const features = [
  {
    icon: FaUsers,
    number: "01",
    title: "Meet your community",
    description:
      "Connect with local organizations and people who care about the same things you do.",
  },
  {
    icon: FaHandsHelping,
    number: "02",
    title: "Put care into action",
    description:
      "Find welcoming volunteer opportunities where your time and skills can make a difference.",
  },
  {
    icon: FaCalendarAlt,
    number: "03",
    title: "Show up together",
    description:
      "Discover upcoming events, get the details, and join a community effort that matters.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <span className="eyebrow">Why NGO Connect</span>
            <h2 className="section-title mt-5 max-w-lg">
              A good place to start doing good.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[#68766d] md:justify-self-end md:text-lg">
            Meaningful change starts close to home. We make it easier for
            volunteers and organizations to find each other and get moving.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {features.map(({ icon: Icon, number, title, description }) => (
            <article
              key={number}
              className="group rounded-3xl border border-[#e8ede7] bg-[#fbfcf9] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c5d8c8] hover:shadow-[0_20px_40px_-32px_rgba(29,75,52,0.5)] sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#eaf2e8] text-[#3d7655] transition group-hover:bg-[#dcebdc]">
                  {React.createElement(Icon, { "aria-hidden": true, size: 19 })}
                </span>
                <span className="font-mono text-xs text-[#9aa69c]">
                  {number}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em] text-[#23342a]">
                {title}
              </h3>
              <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-[#748178]">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#eef4eb] p-6 sm:flex-row sm:items-center sm:px-9 sm:py-7">
          <div>
            <p className="font-serif text-2xl text-[#294a36]">
              Your next good thing is out there.
            </p>
            <p className="mt-1 text-sm text-[#718074]">
              Take a look at the opportunities waiting for you.
            </p>
          </div>
          <Link
            to="/register"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#255b43] px-5 text-sm font-semibold text-white transition hover:bg-[#1d4b37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#255b43]"
          >
            Join the community <FaArrowRight aria-hidden="true" size={12} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
