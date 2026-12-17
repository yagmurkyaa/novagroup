import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Mevcut Durum Analizi',
    description:
      'Finansal, operasyonel ve organizasyonel veriler incelenerek öncelikli gelişim alanları belirlenir.',
  },
  {
    step: '02',
    title: 'Strateji ve Yol Haritası',
    description:
      'Ölçülebilir KPI hedefleri, bütçe sınırları ve faz bazlı uygulama takvimi netleştirilir.',
  },
  {
    step: '03',
    title: 'Sahada Uygulama',
    description:
      'Yönetim ekibinizle omuz omuza çalışılarak yeni süreçler, sistemler ve standartlar devreye alınır.',
  },
  {
    step: '04',
    title: 'Ölçüm ve Süreklilik',
    description:
      'Çeyreklik performans değerlendirmeleriyle kazanımların kurum içinde kalıcı hale gelmesi sağlanır.',
  },
] as const;

export default function Services() {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-700">NOVA GROUP</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Hizmetlerimiz
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            İşletmenizin sürdürülebilir büyümesi, kurumsal yönetim olgunluğu ve
            dijital verimliliği için altı temel uzmanlık alanında profesyonel
            çözümler sunuyoruz.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-gold-500"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-2xl font-bold tabular-nums text-gold-600">
                      {service.number}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      Kurumsal Çözüm
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-bold text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-line pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-xs font-medium text-ink-muted">
                    {service.outcomeMetric}
                  </p>
                  <Link
                    to={`/contact?konu=${encodeURIComponent(service.title)}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors hover:text-navy-900"
                  >
                    <span>Teklif ve Bilgi Al</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Methodology Section */}
          <div className="mt-20 border-t border-line pt-16">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-gold-700">
                Çalışma Metodolojimiz
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-ink">
                Her Projede Dört Adımlı Uygulama Disiplini
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-lg border border-line bg-surface p-6"
                >
                  <p className="font-display text-xl font-bold tabular-nums text-gold-600">
                    {item.step}
                  </p>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
