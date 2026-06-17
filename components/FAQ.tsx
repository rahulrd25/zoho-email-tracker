'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FAQItem[] = [
    {
      question: 'How does Zoho Mail Tracker work?',
      answer: 'The tracker embeds a microscopic invisible pixel inside outgoing emails to record opens. For link clicks, links are wrapped in a tracking redirect. It integrates as a browser extension to show notifications and update your timeline.',
    },
    {
      question: 'Is my data secure?',
      answer: 'Absolutely. We do not store or read the body of your emails. We only register tracking parameters (recipient email, links tracked, and open timestamps) required to display reports.',
    },
    {
      question: 'Do I need to change my Zoho Mail settings?',
      answer: 'No. The tracking works seamlessly with your existing Zoho Mail account. The browser extension automatically runs in the background whenever you compose or send an email.',
    },
    {
      question: 'What are the system requirements?',
      answer: 'Zoho Mail Tracker runs on any modern browser (Chrome, Edge, Brave, Safari) through our lightweight browser extension. It supports both the web-based Zoho Mail client and Zoho CRM email panels.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-slate-50 py-20 px-6 border-b border-slate-200">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-zoho-text-dark">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 mt-2">
            Have questions about how it works? We have answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded overflow-hidden shadow-sm transition-zoho"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-zoho-text-dark hover:bg-slate-50 transition-zoho"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4 bg-slate-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
