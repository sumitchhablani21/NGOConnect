import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowRight, FaLeaf } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logout();
      closeMenu();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7ece5]/90 bg-[#fbfcf9]/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
        aria-label="Main navigation"
      >
        <Link
          to={currentUser ? "/events" : "/"}
          onClick={closeMenu}
          className="flex items-center gap-2.5 rounded-lg text-[#23372b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b7655]"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#255b43] text-white">
            <FaLeaf aria-hidden="true" size={15} />
          </span>
          <span className="text-[1.05rem] font-semibold tracking-[-0.04em]">
            NGO <span className="font-normal text-[#66806e]">Connect</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {currentUser ? (
            <>
              <Link
                to="/events"
                className="text-sm font-medium text-[#526258] transition hover:text-[#255b43]"
              >
                Explore events
              </Link>
              {currentUser.role === "admin" && (
                <Link
                  to="/events/create"
                  className="text-sm font-medium text-[#526258] transition hover:text-[#255b43]"
                >
                  Create event
                </Link>
              )}
              <span className="h-5 w-px bg-[#dfe6de]" />
              <span className="max-w-36 truncate text-sm text-[#718074]">
                {currentUser.fullName}
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dce5dc] px-4 text-sm font-semibold text-[#405849] transition hover:border-[#a9c2ad] hover:bg-[#f1f6ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655]"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <a
                href="/#about"
                className="text-sm font-medium text-[#526258] transition hover:text-[#255b43]"
              >
                Our mission
              </a>
              <Link
                to="/login"
                className="text-sm font-semibold text-[#405849] transition hover:text-[#255b43]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#255b43] px-5 text-sm font-semibold text-white transition hover:bg-[#1d4b37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#255b43]"
              >
                Get started <FaArrowRight aria-hidden="true" size={11} />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-[#e1e8e0] text-[#385543] transition hover:bg-[#f1f6ef] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b7655] md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="flex w-[18px] flex-col gap-[5px]" aria-hidden="true">
            <span
              className={`h-0.5 rounded bg-current transition ${
                isMenuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 rounded bg-current transition ${
                isMenuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#e7ece5] bg-[#fbfcf9] transition-[max-height,opacity] duration-300 md:hidden ${
          isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto grid max-w-7xl gap-1 px-5 py-3 sm:px-8">
          {currentUser ? (
            <>
              <Link
                to="/events"
                onClick={closeMenu}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#405849] hover:bg-[#f1f6ef]"
              >
                Explore events
              </Link>
              {currentUser.role === "admin" && (
                <Link
                  to="/events/create"
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-[#405849] hover:bg-[#f1f6ef]"
                >
                  Create event
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="rounded-xl px-3 py-3 text-left text-sm font-medium text-[#405849] hover:bg-[#f1f6ef]"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <a
                href="/#about"
                onClick={closeMenu}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#405849] hover:bg-[#f1f6ef]"
              >
                Our mission
              </a>
              <Link
                to="/login"
                onClick={closeMenu}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#405849] hover:bg-[#f1f6ef]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                onClick={closeMenu}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#405849] hover:bg-[#f1f6ef]"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
