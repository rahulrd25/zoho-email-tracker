'use client';

import React, { useEffect } from 'react';
import Logo from '@/components/Logo';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import DashboardPreview from '@/components/DashboardPreview';
import FAQ from '@/components/FAQ';
import WaitlistForm from '@/components/WaitlistForm';
import Footer from '@/components/Footer';
import { posthog } from '@/lib/posthog';

export default function Home() {
  useEffect(() => {
    // Record page view event to PostHog
    posthog.capture('landing_page_viewed', {
      url: window.location.href,
      path: window.location.pathname,
      timestamp: new Date().toISOString(),
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 z-50 px-8 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8" />
            <span className="font-black text-zoho-text-dark text-base tracking-tight">Zoho Mail Tracker</span>
          </div>
          <div>
            <a
              href="#waitlist-section"
              className="px-5 py-2.5 bg-zoho-blue hover:bg-zoho-blue-hover text-white text-xs font-bold rounded shadow-sm transition-zoho"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <Features />
        <DashboardPreview />
        <FAQ />
        <WaitlistForm />
      </main>

      <Footer />
    </div>
  );
}
