'use client';

import React from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import Footer from '@/components/Footer';

export default function ThankYou() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="w-7 h-7" />
            <span className="font-extrabold text-zoho-text-dark text-sm tracking-tight">Zoho Mail Tracker</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-6">
        <div className="bg-white border border-slate-300 rounded p-8 md:p-10 shadow-sm max-w-md w-full text-center">
          <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 text-zoho-green rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h1 className="text-2xl font-extrabold text-zoho-text-dark mb-4">
            Thanks for joining!
          </h1>

          <p className="text-slate-600 leading-relaxed mb-8 text-sm">
              We&apos;re speaking with Zoho Mail users and will invite early testers soon. Keep an eye on your inbox for updates.
          </p>

          <div className="border-t border-slate-200 pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-zoho-blue hover:text-zoho-blue-hover transition-zoho"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Landing Page
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
