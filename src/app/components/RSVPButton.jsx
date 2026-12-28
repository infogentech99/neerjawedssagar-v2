"use client";

import { useEffect, useState } from "react";
import RSVPForm from "./RSVPForm";

export default function RSVPButton() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-4 w-36 cursor-pointer rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 text-center text-[12px] tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:px-16 md:py-2.5 md:text-[17px] lg:px-16 lg:py-2.5 lg:text-[20px] jacques-francois-regular"
      >
        Click Here
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#261411]/60 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="rsvp-title"
            className="relative my-auto w-full max-w-[600px] rounded-xl bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-3 z-10 rounded-full px-2 py-1 text-2xl leading-none text-[#5A4D33] hover:bg-[#f3eee4]"
              aria-label="Close RSVP form"
              autoFocus
            >
              &times;
            </button>
            <RSVPForm />
          </div>
        </div>
      )}
    </>
  );
}
