import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface NavbarProps {
  onOpenRestSpace: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({onOpenRestSpace}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    {href: '#jelajah-genre', label: 'Jelajah Genre'},
    {href: '#studio-nada', label: 'Studio Nada'},
    {href: '#kuis-santai', label: 'Kuis Santai'},
    {href: '#lencana-saya', label: 'Lencana'},
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-200/70 bg-[#F6FBF9]/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-[#0E1525]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#atas"
          className="font-display text-xl font-bold tracking-tight text-teal-800 whitespace-nowrap shrink-0 dark:text-teal-300"
        >
          NadaTenang
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-teal-700 hover:underline hover:underline-offset-4 dark:hover:text-teal-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenRestSpace}
            className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 whitespace-nowrap shrink-0 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
          >
            Ruang Istirahat
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 text-slate-700 md:hidden dark:border-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-emerald-100 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#131C31]">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-50 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
