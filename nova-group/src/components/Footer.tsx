import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../data/siteData';

const FOOTER_LINKS = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/about', label: 'Hakkımızda' },
  { to: '/services', label: 'Hizmetlerimiz' },
  { to: '/projects', label: 'Projelerimiz' },
  { to: '/references', label: 'Referanslarımız' },
  { to: '/news', label: 'Haberler' },
  { to: '/contact', label: 'İletişim' },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-block font-display text-xl font-extrabold tracking-[0.04em] text-white"
            >
              NOVA<span className="ml-1.5 text-gold-500">GROUP</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Kurumsal yönetim, proje geliştirme ve dijital dönüşüm alanlarında
              ölçülebilir ve sürdürülebilir sonuçlar üreten stratejik çözüm ortağınız.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white">
              Sayfalar
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors duration-150 hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">
              İletişim
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-slate-400">
              <p>{CONTACT_INFO.address}</p>
              <p className="tabular-nums">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-gold-400"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition-colors hover:text-gold-400"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 NOVA GROUP. Tüm hakları saklıdır.</p>
          <p>{CONTACT_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
