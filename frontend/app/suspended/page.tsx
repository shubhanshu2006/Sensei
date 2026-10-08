'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useUser, useClerk } from '@clerk/nextjs';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import {
  ShieldAlert,
  Mail,
  LogOut,
  ArrowLeft,
  HelpCircle,
  AlertTriangle,
  Loader2,
  ExternalLink,
} from 'lucide-react';

export default function SuspendedPage() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      if (typeof signOut === 'function') {
        await signOut();
      }
    } catch (err) {
      console.warn('Sign out caught error:', err);
    } finally {
      window.location.href = '/sign-in';
    }
  };

  const accountEmail = user?.primaryEmailAddress?.emailAddress;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff8f3] via-white to-rose-50/40 relative overflow-hidden flex flex-col justify-between">
      {/* Background ambient lighting */}
      <div className="absolute top-0 -left-40 w-96 h-96 bg-gradient-to-br from-rose-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-gradient-to-tl from-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Top Navbar Header */}
      <header className="relative z-10 px-6 sm:px-12 py-6 max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 group-hover:text-slate-900 transition-all" />
          <span>Back to Home</span>
        </Link>

        <Link href="/" className="flex items-center group py-0.5">
          <Image
            src="/Logo.png"
            alt="Sensei"
            width={125}
            height={36}
            priority
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </Link>
      </header>

      {/* Main Suspended Content */}
      <main className="relative z-10 max-w-2xl mx-auto w-full px-6 py-6 sm:py-10 flex-1 flex items-center justify-center">
        <Card className="w-full border border-rose-200/80 shadow-2xl shadow-rose-500/10 bg-white/95 backdrop-blur-xl rounded-3xl overflow-hidden">
          {/* Top warning gradient bar */}
          <div className="h-2.5 w-full bg-gradient-to-r from-red-500 via-rose-500 to-amber-500" />

          <CardHeader className="text-center pt-8 pb-4 px-6 sm:px-10">
            {/* Suspended Icon Badge */}
            <div className="relative mx-auto mb-4">
              <div className="w-20 h-20 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 shadow-sm mx-auto">
                <ShieldAlert className="h-10 w-10" />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-red-600 text-white rounded-full p-1 border-2 border-white shadow-xs">
                <AlertTriangle className="h-3.5 w-3.5" />
              </div>
            </div>

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
              Account Status: Suspended
            </div>

            <CardTitle className="text-2xl sm:text-3xl font-serif font-bold text-slate-950 tracking-tight">
              Your Account Has Been Suspended
            </CardTitle>

            <CardDescription className="text-slate-600 text-sm sm:text-base mt-2 max-w-md mx-auto leading-relaxed">
              Your Sensei account has been placed on hold by an administrator. Access to mock interviews, dimensional scorecards, and platform services is currently disabled.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-2 pb-8 px-6 sm:px-10 space-y-6">
            {/* Account Details Box */}
            {isLoaded && accountEmail && (
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Affected Account
                  </p>
                  <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">
                    {accountEmail}
                  </p>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider">
                  SUSPENDED
                </span>
              </div>
            )}

            {/* Explanatory Notice */}
            <div className="bg-rose-50/60 rounded-2xl p-4 sm:p-5 border border-rose-200/70 space-y-2">
              <div className="flex items-center gap-2 text-rose-900 font-semibold text-sm">
                <HelpCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Why did this happen?</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Accounts may be suspended for violations of our Terms of Service (such as abusive conduct, automated scraping, unauthorized credit transfers, or account sharing) or pending administrative identity verification.
              </p>
            </div>

            {/* Appeal & Resolution Step */}
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70 space-y-1.5 text-xs sm:text-sm text-slate-700">
              <p className="font-semibold text-amber-950">Need to appeal or think this is an error?</p>
              <p className="text-slate-600 text-xs leading-relaxed">
                If you believe this suspension is a mistake, you can submit an appeal to our review desk. Please include your registered email and relevant details.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="mailto:shubhanshus450@gmail.com?subject=Account%20Suspension%20Appeal%20-%20Sensei"
                className="flex-1 h-12 inline-flex items-center justify-center gap-2 px-5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 hover:from-orange-600 hover:via-rose-600 hover:to-pink-600 shadow-md shadow-orange-500/20 active:scale-[0.99] transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Email Support Desk</span>
              </a>

              <Link
                href="/contact"
                className="h-12 inline-flex items-center justify-center gap-2 px-5 rounded-xl font-medium text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 transition-colors"
              >
                <span>Contact Desk</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </Link>
            </div>

            {/* Sign Out Action */}
            <div className="pt-2 border-t border-slate-100 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-60"
              >
                {isSigningOut ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-600" />
                    <span>Signing out...</span>
                  </>
                ) : (
                  <>
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign out of this account</span>
                  </>
                )}
              </button>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-6 max-w-7xl mx-auto w-full text-center text-xs text-slate-500 border-t border-slate-200/60 mt-4">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <span>&copy; {new Date().getFullYear()} Sensei. All rights reserved.</span>
          <Link href="/privacy" className="hover:text-slate-900 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-slate-900 transition-colors">
            Terms of Service
          </Link>
          <Link href="/contact" className="hover:text-slate-900 transition-colors">
            Contact Support
          </Link>
        </div>
      </footer>
    </div>
  );
}
