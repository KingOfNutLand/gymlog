'use client';

import { Suspense, useEffect, useLayoutEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { useStore } from '@/lib/store';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userData, refreshData } = useStore();

  // Register the PWA service worker (offline shell).
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  useLayoutEffect(() => {
    refreshData();

    // Apply theme
    const root = document.documentElement;
    if (userData.theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else if (userData.theme === 'light') {
      root.removeAttribute('data-theme');
    } else {
      // system
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
    }
    document.documentElement.lang = userData.language;
  }, [userData.theme, userData.language, refreshData]);

  return (
    <div className="min-h-screen">
      <Suspense fallback={null}>
        <Header />
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </Suspense>
    </div>
  );
}
