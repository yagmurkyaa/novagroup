import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/about', label: 'Hakkımızda' },
  { to: '/services', label: 'Hizmetler' },
  { to: '/projects', label: 'Projeler' },
  { to: '/references', label: 'Referanslar' },
  { to: '/news', label: 'Haberler' },
] as const;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-900/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:h-[76px] lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="shrink-0 whitespace-nowrap font-display text-xl font-extrabold tracking-[0.04em] text-white transition-opacity duration-150 hover:opacity-90"
        >
          NOVA<span className="ml-1.5 text-gold-500">GROUP</span>
        </Link>

        {/* Zone 2: Primary Navigation (5 concise single-line text links) */}
        <nav
          aria-label="Ana navigasyon"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative shrink-0 whitespace-nowrap py-1 text-sm font-medium tracking-[0.01em] transition-colors duration-150 ${
                  isActive
                    ? 'text-gold-400 after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-gold-500'
                    : 'text-slate-200 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/contact"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-950 transition-colors duration-150 hover:bg-gold-400 md:inline-flex"
          >
            <span>Bize Ulaşın</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-slate-100 transition-colors duration-150 hover:border-gold-500/60 hover:text-gold-400 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobil navigasyon"
          className="border-t border-white/10 bg-navy-900 px-6 pb-6 pt-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-3 text-base font-medium transition-colors ${
                  isActive ? 'text-gold-400' : 'text-slate-200 hover:text-white'
                }`
              }
            >
              Ana Sayfa
            </NavLink>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-3 text-base font-medium transition-colors ${
                    isActive ? 'text-gold-400' : 'text-slate-200 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-gold-500 px-4 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
          >
            <span>Bize Ulaşın</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
