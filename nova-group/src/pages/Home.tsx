import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import {
  COMPANY_METRICS,
  IMAGES,
  PROJECTS,
  REFERENCES,
  SERVICES,
} from '../data/siteData';

export default function Home() {
  const featuredServices = SERVICES.filter((service) => service.featuredOnHome);
  const featuredProjects = PROJECTS.slice(0, 3);
  const featuredQuote = REFERENCES[0].quote;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 35%, rgba(39, 64, 99, 0.55) 0%, rgba(13, 27, 48, 0.96) 62%)',
          }}
        />
        <div className="relative mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium tracking-[0.02em] text-gold-400">
                Kurumsal Yönetim · Strateji · Proje Geliştirme
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.2vw,3.75rem)] font-extrabold leading-[1.08] text-white">
                Geleceği <span className="text-gold-400">Birlikte</span> İnşa Ediyoruz.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 tracking-[0.01em] sm:text-lg">
                Kurumsal şirketlerin yönetim mimarisini güçlendiriyor, kritik
                projelerini bütçe ve takvim disipliniyle hayata geçiriyoruz.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors duration-150 hover:bg-gold-400"
                >
                  <span>Ön Görüşme Planlayın</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-gold-400 hover:text-gold-300"
                >
                  <span>Hizmetlerimizi İnceleyin</span>
                </Link>
              </div>
            </div>

            {/* Hero Architectural Focal Visual */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-lg border border-white/15 sm:min-h-[380px]">
                <MediaFrame
                  src={IMAGES.heroIstanbul}
                  alt="İstanbul Boğazı manzaralı NOVA GROUP kurumsal merkez mimarisi"
                  fallbackTitle="NOVA GROUP · İstanbul"
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-xs font-medium text-gold-400">
                    İstanbul Merkez · 2012’den Beri
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    Güçlü Vizyon, Ölçülebilir Kurumsal Etki.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Proof Strip directly below Hero split */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-10 lg:grid-cols-4 lg:gap-8">
            {COMPANY_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-extrabold tabular-nums text-gold-400 sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Overview Section */}
      <section className="border-b border-line bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <MediaFrame
                src={IMAGES.aboutBoardroom}
                alt="NOVA GROUP yönetici toplantı salonu ve strateji çalışma ortamı"
                fallbackTitle="NOVA GROUP Yönetim Ofisi"
                className="aspect-[4/3] w-full rounded-lg border border-line lg:h-full lg:aspect-auto"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-semibold text-gold-700">Biz Kimiz</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
                Değer Üreten Bir Gelecek İçin Çalışıyoruz.
              </h2>
              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-ink-muted">
                NOVA GROUP olarak müşterilerimize güvenilir, şeffaf ve sürdürülebilir
                kurumsal çözümler sunuyoruz. Yalnızca strateji belgesi hazırlamakla
                kalmıyor; yönetim ekiplerinizle sahada birlikte çalışarak her projede
                kalıcı performans artışı ve uzun vadeli iş ortaklığı kuruyoruz.
              </p>

              <div className="mt-8 grid gap-6 border-t border-line pt-7 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    Ölçülebilir Yaklaşım
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    Her proje başlangıcında net performans göstergeleri, bütçe
                    sınırları ve faz bazlı teslim takvimi belirlenir.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    Uzun Vadeli Ortaklık
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    Teslimat sonrasında da çeyreklik değerlendirme döngüleriyle
                    kurumsal kazanımların kalıcılığını takip ediyoruz.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-colors hover:text-gold-700"
                >
                  <span>Hakkımızda Daha Fazla Bilgi Edinin</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities / Asymmetric Bento Grid */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gold-700">
                Uzmanlık Alanlarımız
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                İşletmenizin Büyüme İhtiyaçlarına Yönelik Çözümler
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-navy-800 transition-colors hover:text-gold-700"
            >
              <span>Tüm Hizmetleri Gör (6)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {featuredServices.map((service, index) => {
              const isWide = index === 0 || index === 3;
              return (
                <article
                  key={service.id}
                  className={`flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-gold-500 ${
                    isWide ? 'md:col-span-7' : 'md:col-span-5'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-2xl font-bold tabular-nums text-gold-600">
                        {service.number}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {service.outcomeMetric}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                    <Link
                      to={`/contact?konu=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors hover:text-navy-900"
                    >
                      <span>Bilgi Al</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/services"
                      className="text-xs font-medium text-ink-muted transition-colors hover:text-ink"
                    >
                      Kapsamı incele
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects / Proof of Impact */}
      <section className="border-y border-line bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gold-700">
                Seçili Projelerimiz
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Somut Sonuçlar Üreten Kurumsal Çalışmalar
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-navy-800 transition-colors hover:text-gold-700"
            >
              <span>Tüm Projeleri İncele</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-canvas transition-colors duration-150 hover:border-gold-500"
              >
                <MediaFrame
                  src={project.image}
                  alt={project.imageAlt ?? project.title}
                  fallbackTitle={project.title}
                  className="aspect-[4/3] w-full"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.duration}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-line pt-4">
                    <p className="font-display text-base font-bold tabular-nums text-navy-900">
                      {project.impactMetric}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {project.impactContext}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Proof & Attributable Testimonial */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-gold-700">
                İş Ortaklarımız
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-ink">
                Güven Üzerine Kurulu Kurumsal İş Birlikleri
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Finans, inşaat, teknoloji ve danışmanlık sektörlerindeki öncü
                kurumlarla uzun vadeli projeler yürütüyoruz.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6">
                {REFERENCES.map((ref) => (
                  <div key={ref.id} className="text-sm">
                    <p className="font-display font-bold text-ink">{ref.name}</p>
                    <p className="text-xs text-ink-muted">{ref.sector}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/references"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy-800 transition-colors hover:text-gold-700"
              >
                <span>Referanslarımızı Görün</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {featuredQuote && (
              <div className="lg:col-span-7">
                <figure className="rounded-lg border border-line bg-surface p-8 sm:p-10">
                  <p className="text-xs font-semibold text-gold-700">
                    İş Ortağı Değerlendirmesi · ABC Teknoloji
                  </p>
                  <blockquote className="mt-5 font-display text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
                    “{featuredQuote.text}”
                  </blockquote>
                  <figcaption className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                    <div>
                      <p className="font-display text-sm font-bold text-ink">
                        {featuredQuote.author}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {featuredQuote.role}
                      </p>
                    </div>
                    <p className="text-xs font-medium tabular-nums text-navy-800">
                      İş Birliği Başlangıcı: 2023
                    </p>
                  </figcaption>
                </figure>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Conversion Band */}
      <section className="bg-navy-900 py-20 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gold-400">İletişim</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Birlikte Çalışmaya Hazır mısınız?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Kurumsal projeleriniz, dijital dönüşüm planlarınız ve danışmanlık
              talepleriniz için ekibimizle doğrudan iletişime geçin.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition-colors duration-150 hover:bg-gold-400"
          >
            <span>İletişime Geçin</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
