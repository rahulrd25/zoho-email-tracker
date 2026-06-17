import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Email Open & Click Tracking for Zoho Mail | Zoho Mail Tracker',
  description: 'Know when your emails are opened, links are clicked, and prospects engage. Simple, lightweight tracking built specifically for Zoho Mail users.',
  keywords: 'Zoho Mail, Email Tracking, Open Tracking, Link Tracking, Sales Engagement, Zoho Mail Extension',
  openGraph: {
    title: 'Email Open & Click Tracking for Zoho Mail',
    description: 'Know when your emails are opened, links are clicked, and prospects engage.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full bg-white text-slate-800 flex flex-col font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
