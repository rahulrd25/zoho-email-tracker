'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { posthog } from '@/lib/posthog';

export default function WaitlistForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Track if form started tracking has already fired to avoid duplicate events
  const formStartedRef = useRef(false);

  const handleFieldInteraction = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      posthog.capture('waitlist_form_started', {
        timestamp: new Date().toISOString(),
      });
    }
  };

  const syncAriaInvalid = (input: HTMLInputElement | HTMLSelectElement) => {
    if (!input.checkValidity()) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    syncAriaInvalid(e.target);
  };

  const handleInput = (e: React.FormEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    if (target.checkValidity()) {
      target.removeAttribute('aria-invalid');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    // Extra validation
    if (!name.trim() || !email.trim() || !company.trim() || !companySize) {
      setErrorMsg('Please fill out all required fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          company_size: companySize,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      // Track waitlist submission in PostHog
      posthog.capture('waitlist_submitted', {
        company_size: companySize,
        timestamp: new Date().toISOString(),
      });

      // Redirect to success page
      router.push('/thank-you');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist-section" className="bg-white py-20 px-6 border-b border-slate-200">
      <div className="max-w-md mx-auto">
        <div className="bg-white border border-slate-300 rounded p-8 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-zoho-text-dark">Join the Waitlist</h2>
            <p className="text-slate-500 text-sm mt-1">
              Be the first to access the Zoho Mail Tracker browser extension.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-zoho-red text-sm font-medium rounded">
              ⚠️ {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Full Name <span className="text-zoho-red">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={handleFieldInteraction}
                onBlur={handleBlur}
                onInput={handleInput}
                className="zoho-input w-full px-3 py-2 border border-slate-300 rounded text-sm text-zoho-text-dark bg-white focus:outline-none focus:border-zoho-blue focus:ring-1 focus:ring-zoho-blue transition-zoho"
                placeholder="John Smith"
              />
              <div className="error-msg hidden mt-1 text-xs text-zoho-red">
                ❌ Name is required (minimum 2 characters).
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Work Email <span className="text-zoho-red">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={handleFieldInteraction}
                onBlur={handleBlur}
                onInput={handleInput}
                className="zoho-input w-full px-3 py-2 border border-slate-300 rounded text-sm text-zoho-text-dark bg-white focus:outline-none focus:border-zoho-blue focus:ring-1 focus:ring-zoho-blue transition-zoho"
                placeholder="john@company.com"
              />
              <div className="error-msg hidden mt-1 text-xs text-zoho-red">
                ❌ Please enter a valid work email address.
              </div>
            </div>

            <div>
              <label htmlFor="company" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Company Name <span className="text-zoho-red">*</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                onFocus={handleFieldInteraction}
                onBlur={handleBlur}
                onInput={handleInput}
                className="zoho-input w-full px-3 py-2 border border-slate-300 rounded text-sm text-zoho-text-dark bg-white focus:outline-none focus:border-zoho-blue focus:ring-1 focus:ring-zoho-blue transition-zoho"
                placeholder="Acme Corp"
              />
              <div className="error-msg hidden mt-1 text-xs text-zoho-red">
                ❌ Company name is required.
              </div>
            </div>

            <div>
              <label htmlFor="companySize" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Company Size <span className="text-zoho-red">*</span>
              </label>
              <select
                id="companySize"
                name="companySize"
                required
                value={companySize}
                onChange={(e) => setCompanySize(e.target.value)}
                onFocus={handleFieldInteraction}
                onBlur={handleBlur}
                onInput={handleInput}
                className="zoho-input w-full px-3 py-2 border border-slate-300 rounded text-sm text-zoho-text-dark bg-white focus:outline-none focus:border-zoho-blue focus:ring-1 focus:ring-zoho-blue transition-zoho"
              >
                <option value="">Select Company Size</option>
                <option value="1-5">1-5 employees</option>
                <option value="6-20">6-20 employees</option>
                <option value="21-100">21-100 employees</option>
                <option value="100+">100+ employees</option>
              </select>
              <div className="error-msg hidden mt-1 text-xs text-zoho-red">
                ❌ Please select a company size.
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-zoho-blue hover:bg-zoho-blue-hover disabled:bg-blue-300 text-white font-bold rounded shadow-sm transition-zoho cursor-pointer text-sm"
            >
              {loading ? 'Submitting...' : 'Join Waitlist'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
