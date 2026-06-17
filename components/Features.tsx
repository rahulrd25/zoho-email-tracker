'use client';

import React from 'react';
import { MailOpen, Link, Bell, Clock } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'Real-Time Read Receipts',
      description: 'Know the exact minute your email is opened. No more "did they get my message?" anxiety or premature follow-ups.',
      icon: MailOpen,
      iconColor: 'text-zoho-blue bg-blue-50 border-blue-100',
    },
    {
      title: 'Precise Link Analytics',
      description: 'Track every clicked link. Instantly identify which pricing pages, proposal decks, or document attachments your prospects care about.',
      icon: Link,
      iconColor: 'text-zoho-green bg-emerald-50 border-emerald-100',
    },
    {
      title: 'Instant Desktop Alerts',
      description: 'Receive immediate notifications the moment an email is viewed. Reach out when you are top-of-mind and they are active.',
      icon: Bell,
      iconColor: 'text-zoho-yellow bg-amber-50 border-amber-100',
    },
    {
      title: 'Unified Activity History',
      description: 'Access a clean, chronological timeline of opens, click counts, locations, and device types right next to your folders.',
      icon: Clock,
      iconColor: 'text-zoho-blue bg-sky-50 border-sky-100',
    },
  ];

  return (
    <section id="features-section" className="bg-slate-50 py-20 px-6 border-b border-slate-200">
      <div className="max-w-5xl mx-auto">
        
        {/* Section 2: Problem Statement */}
        <div className="bg-white border border-slate-200 rounded p-8 md:p-10 mb-16 shadow-sm max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded bg-red-50 border border-red-100 flex items-center justify-center text-zoho-red font-bold text-xl">
              !
            </div>
            <div>
              <h2 className="text-xl font-bold text-zoho-text-dark mb-2">
                Why Zoho Mail users miss important opportunities
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm">
                Zoho Mail helps you send emails, but not track them. See when emails are opened and links are clicked so you can follow up with confidence.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Features */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-zoho-text-dark">
            Lightweight tracking, heavy results
          </h2>
          <p className="text-slate-500 mt-2">
            No CRM bloat. No complex configuration. It just works inside your webmail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded p-6 shadow-sm hover:border-slate-300 transition-zoho flex gap-5"
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded border flex items-center justify-center ${feature.iconColor}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zoho-text-dark mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
