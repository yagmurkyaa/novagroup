import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { REFERENCES } from '../data/siteData';

const SECTORS = [
  'Tümü',
  'Teknoloji',
  'İnşaat & Gayrimenkul',
  'Holding & Finans',
  'Danışmanlık',
] as const;

type SectorFilter = (typeof SECTORS)[number];

export default function References() {
  const [selectedSector, setSelectedSector] = useState<SectorFilter>('Tümü');

  const filteredReferences =
    selectedSector === 'Tümü'
      ? REFERENCES
      : REFERENCES.filter((item) => item.sector === selectedSector);

  const testimonials = REFERENCES.filter((item) => item.quote);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-700">İş Ortaklarımız</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Referanslarımız
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Güven, şeffaflık ve ortak başarı üzerine kurulu uzun vadeli kurumsal
            iş birliklerimiz.
          </p>

          {/* Interactive Sector Filter */}
          <div
            role="tablist"
            aria-label="Sektöre göre filtrele"
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-canvas p-1"
          >
            {SECTORS.map((sector) => {
              const isSelected = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSector(sector)}
                  className={`shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                    isSelected
                      ? 'bg-navy-900 text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {sector}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredReferences.map((reference) => (
              <article
                key={reference.id}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-gold-500"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-2xl font-bold tabular-nums text-gold-600">
                      {reference.number}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-ink-muted">
                      {reference.partnershipSince}’den beri
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-ink">
                    {reference.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-gold-700">
                    {reference.sector} · {reference.scope}
                  </p>
                </div>

                <p className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-ink-muted">
                  {reference.result}
                </p>
              </article>
            ))}
          </div>

          {/* Attributable Executive Testimonials */}
          <div className="mt-20 border-t border-line pt-16">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gold-700">
                Yönetici Görüşleri
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-ink">
                İş Ortaklarımız Ne Diyor?
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7"
                >
                  <blockquote className="text-sm leading-relaxed text-ink">
                    “{item.quote?.text}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    <p className="font-display text-sm font-bold text-ink">
                      {item.quote?.author}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {item.quote?.role}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Yeni Bir İş Birliği Başlatalım
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Sektörünüze özel referans sunumumuzu talep etmek için bizimle
                iletişime geçebilirsiniz.
              </p>
            </div>
            <Link
              to="/contact?konu=Referans%20ve%20İş%20Birliği%20Talebi"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              <span>İletişime Geçin</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
