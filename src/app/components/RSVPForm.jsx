
"use client";

import { useEffect, useState } from "react";

export default function RSVPForm() {
  const [formData, setFormData] = useState({
    name: "",
    blessing: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  useEffect(() => {
    if (!showPopup) return;

    const timeoutId = window.setTimeout(() => setShowPopup(false), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [showPopup]);

  // Form Submit
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || showPopup) return;

    setIsSubmitting(true);
    setSubmissionError("");

    try {
      const submission = new FormData();

      submission.append("name", formData.name.trim());
      submission.append("blessing", formData.blessing.trim());

      const response = await fetch("/api/rsvp", {
        method: "POST",
        body: submission,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "We couldn't send your RSVP. Please try again."
        );
      }

      setShowPopup(true);
    } catch (error) {
      console.error("RSVP submission error:", error);

      setSubmissionError(
        error.message || "We couldn't send your RSVP. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const labelClass =
    "block text-left text-[14px] uppercase tracking-[3px] text-[#92917e]";

  return (
    <section className="relative rounded-xl bg-[#fff] px-0 pb-1 font-serif text-[#38372d]">
      <div className="mx-auto w-full max-w-[600px]">

        
        <h2
          id="rsvp-title"
          className="mb-4 text-[24px] font-normal leading-tight text-[#38372d] font-semibold"
        >
         Drop Your Wishes
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Guest Name */}
          <div>
            <label htmlFor="name" className={`${labelClass} mb-2`}>
              Guest name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={(event) =>
                setFormData((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
              }
              className="w-full rounded-xl border border-[#d8d2c4] bg-transparent px-5 py-3 text-left text-[15px] text-[#38372d] outline-none placeholder:text-[#928f84] focus:border-[#6F7558]"
              required
              maxLength={100}
              disabled={isSubmitting || showPopup}
            />
          </div>

          {/* Blessing */}
          <div>
            <label htmlFor="blessing" className={`${labelClass} mb-2`}>
              Blessing
            </label>
            <textarea
              id="blessing"
              name="blessing"
              placeholder="Write your blessing for the couple"
              value={formData.blessing}
              onChange={(event) =>
                setFormData((previous) => ({
                  ...previous,
                  blessing: event.target.value,
                }))
              }
              className="min-h-[144px] w-full resize-y rounded-xl border border-[#d8d2c4] bg-transparent px-5 py-4 text-left text-[15px] text-[#38372d] outline-none placeholder:text-[#928f84] focus:border-[#6F7558]"
              required
              maxLength={1000}
              disabled={isSubmitting || showPopup}
            />
          </div>

          {/* Error Message */}
          {submissionError && (
            <p
              role="alert"
              className="text-center text-sm leading-relaxed text-red-700"
            >
              {submissionError}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || showPopup}
            className="flex w-full cursor-pointer items-center justify-center rounded-full bg-[#6F7558] px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[3px] text-[#f8f4eb] transition hover:bg-[#04315a] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>

        </form>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-success-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#261411]/55 p-5"
        >
          <div className="w-full max-w-[340px] animate-[popupIn_0.3s_ease] rounded-[14px] border border-[#d8d2c4] bg-[#fff] px-6 py-8 text-center shadow-2xl">

            <div className="mb-2 text-[32px] text-[#6F7558]">
              ♥
            </div>

            <h3
              id="rsvp-success-title"
              className="mb-2 text-3xl font-normal text-[#38372d]"
            >
              Thank You!
            </h3>

            <p className="text-sm leading-[1.8] text-[#777668]">
              Your response means so much to us. We look forward to celebrating
              with you!
            </p>

          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes popupIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </section>
  );
}