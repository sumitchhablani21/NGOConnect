import React from "react";
import { Link } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e5ebe4] bg-white px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl py-10 sm:py-12">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-lg text-[#23372b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b7655]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#255b43] text-white">
                <FaLeaf aria-hidden="true" size={14} />
              </span>
              <span className="font-semibold tracking-[-0.04em]">
                NGO <span className="font-normal text-[#66806e]">Connect</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-[#748178]">
              Bringing NGOs and volunteers together to create meaningful
              change, one community at a time.
            </p>
          </div>

          {/*  */}

          <div>
            <h2 className="text-sm font-semibold text-[#31443a]">
              Find me around the web
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                ["LinkedIn", "https://www.linkedin.com/in/sumit-chhablani"],
                ["Instagram", "https://www.instagram.com/_sumit19_"],
                ["GitHub", "https://github.com/sumitchhablani21"],
              ].map(([label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-[#e5ebe4] px-3 py-2 text-xs font-medium text-[#68766d] transition hover:border-[#afc8b1] hover:bg-[#f4f8f2] hover:text-[#315d49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
                >
                  {label}
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-[#8a968d]">
              Have a question? Reach out through the creator’s social profiles.
            </p>
          </div>
        </div>

        <div className="mt-9 border-t border-[#edf0eb] pt-5 text-center text-xs text-[#8a968d]">
          © {year} NGO Connect. Made for people who care.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
