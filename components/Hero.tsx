'use client';

import React from 'react';

export default function Hero() {
  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const waitlistElement = document.getElementById('waitlist-section');
    if (waitlistElement) {
      waitlistElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-white py-28 md:py-36 px-8 border-b border-slate-200">
      <div className="max-w-5xl mx-auto text-center">
        {/* Zoho Ecosystem indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded text-xs font-semibold text-slate-600 mb-8 uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-zoho-blue"></span>
          Built exclusively for Zoho Mail
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-zoho-text-dark tracking-tight leading-tight sm:leading-none mb-8">
          Stop guessing. <br className="hidden sm:inline" />
          <span className="text-zoho-blue font-black">Know when your Zoho emails are opened.</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
          Get instant visibility into email engagement. See opens, clicks, and activity as it happens.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleScrollToWaitlist}
            className="w-full sm:w-auto px-10 py-4 bg-zoho-blue hover:bg-zoho-blue-hover text-white font-bold rounded shadow-sm border border-zoho-blue transition-zoho text-center cursor-pointer text-base"
          >
            Join Early Access
          </button>
          <a
            href="#features-section"
            className="w-full sm:w-auto px-10 py-4 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded border border-slate-300 transition-zoho text-center text-base"
          >
            How it works
          </a>
        </div>
      </div>
    </section>
  );
}
