'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang, useT } from '@/lib/i18n';

const navItems = [
  { href: '/dashboard', label: { th: 'แดชบอร์ด', en: 'Dashboard' }, icon: '📊' },
  { href: '/dashboard/workout', label: { th: 'ออกกำลังกาย', en: 'Workout' }, icon: '🏋️' },
  { href: '/dashboard/history', label: { th: 'ประวัติ', en: 'History' }, icon: '📜' },
  { href: '/dashboard/exercises', label: { th: 'คลังท่า', en: 'Exercises' }, icon: '📚' },
  { href: '/dashboard/progress', label: { th: 'ความก้าวหน้า', en: 'Progress' }, icon: '📈' },
  { href: '/dashboard/trash', label: { th: 'ถังขยะ', en: 'Trash' }, icon: '🗑️' },
  { href: '/dashboard/settings', label: { th: 'ตั้งค่า', en: 'Settings' }, icon: '⚙️' },
];

export function Header() {
  const pathname = usePathname();
  const lang = useLang();
  const t = useT();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/70 dark:border-slate-800">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label={t('Main navigation')}>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="group flex items-center gap-2.5">
              <img
                src="/icon-512.png?v=2"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-xl shadow-[0_4px_10px_-4px_rgb(16_185_129/0.7)] transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                Gym<span className="text-emerald-600 dark:text-emerald-400">Nut</span>
              </span>
            </Link>

            <div className="hidden md:flex md:gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors
                      ${isActive
                        ? 'bg-emerald-50 text-emerald-700 shadow-[inset_0_0_0_1px_rgb(16_185_129/0.20)] dark:bg-emerald-900/30 dark:text-emerald-300 dark:shadow-[inset_0_0_0_1px_rgb(16_185_129/0.30)]'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                      }
                    `}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label[lang]}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={t('Toggle menu')}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-slate-200/70 dark:border-slate-800 animate-slide-up">
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`
                      flex items-center gap-3 px-3.5 py-3 min-h-[48px] rounded-xl text-base font-medium transition-colors
                      ${isActive
                        ? 'bg-emerald-50 text-emerald-700 shadow-[inset_0_0_0_1px_rgb(16_185_129/0.20)] dark:bg-emerald-900/30 dark:text-emerald-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }
                    `}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label[lang]}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}