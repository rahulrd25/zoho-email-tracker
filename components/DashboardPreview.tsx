'use client';

import React from 'react';

export default function DashboardPreview() {
  return (
    <section className="bg-white py-20 px-6 border-b border-slate-200">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-zoho-text-dark mb-4">
            Intuitive Activity Dashboard
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Get an instant feed of all email opens and clicks right within your Zoho Mail workspace. Clean, distraction-free, and simple.
          </p>
        </div>

        {/* Browser Mockup Window in Zoho Flat Styling */}
        <div className="bg-white border border-slate-300 rounded shadow-sm overflow-hidden">
          {/* Mockup Header bar */}
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
            </div>
            <div className="bg-white border border-slate-200 rounded text-[11px] text-slate-500 py-0.5 px-3 w-64 text-center truncate">
              zoho.com/mail/tracker-dashboard
            </div>
            <div className="w-10"></div>
          </div>

          {/* Image Container displaying generated wide dashboard-preview */}
          <div className="bg-slate-50 overflow-hidden h-[380px] flex items-start justify-center">
            <img
              src="/dashboard-preview-wide.png?v=3"
              alt="Zoho Mail Tracker Dashboard Activity Feed"
              className="w-full h-auto object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
