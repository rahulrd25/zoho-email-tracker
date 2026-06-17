'use client';

import React from 'react';
import Logo from '@/components/Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-6">
        <div className="flex items-center gap-3">
          <Logo className="w-9 h-9" />
          <span className="font-extrabold text-zoho-text-dark text-base">Zoho Mail Tracker</span>
        </div>

        <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
          Disclaimer: Zoho Mail Tracker is an independent project built by Vaatify. Zoho is a registered trademark of Zoho Corporation. This project is not affiliated with, sponsored by, or endorsed by Zoho Corporation in any way.
        </p>

        <div className="text-xs text-slate-400">
          &copy; {currentYear} Vaatify (<a href="https://vaatify.com" target="_blank" rel="noopener noreferrer" className="hover:text-zoho-blue underline transition-zoho">vaatify.com</a>). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
