import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import { COMPANY_METRICS, IMAGES } from '../data/siteData';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Şeffaf Yönetişim',
    description:
      'Tüm analiz, bütçe ve karar süreçlerini iş ortaklarımızla açık veri ve düzenli raporlama disipliniyle paylaşırız.',
  },
  {
    number: '02',
    title: 'Ölçülebilir Etki',
    description:
      'Her çalışmayı somut performans göstergelerine bağlar, soyut öneriler yerine sahada uygulanabilir çözümler üretiriz.',
  },
  {
    number: '03',
    title: 'Sürdürülebilir Ortaklık',
    description:
      'Kısa vadeli kazanımlar yerine kurum içi yetkinlikleri güçlendiren, yıllar boyu değer üreten uzun vadeli iş birlikleri kurarız.',
  },
] as const;

const MILESTONES = [
  {
    year: '2012',
    title: 'İstanbul’da Kuruluş',
    detail:
      'Kurumsal yönetim ve proje fizibilite danışmanlığı odağıyla faaliyetlerimize başladık.',
  },
  {
    year: '2017',
    title: 'Çok Sektörlü Büyüme',
    detail:
      'İnşaat, finans ve sanayi gruplarına özel Proje Yönetim Ofisi (PMO) hizmet hattını devreye aldık.',
  },
  {
    year: '2022',
    title: 'Dijital Dönüşüm Birimi',
    detail:
      'Süreç otomasyonu ve yönetici karar destek sistemleri üzerine uzman teknoloji ekibimizi kurduk.',
  },
  {
    year: '2026',
    title: '120+ Tamamlanan Proje',
    detail:
      '40’tan fazla aktif kurumsal iş ortağımızla Türkiye’nin önde gelen kurumlarına stratejik değer üretiyoruz.',
  },
] as const;

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-gold-700">NOVA GROUP</p>
              <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
                Hakkımızda
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Güven, kalite ve yenilikçilik ilkeleriyle geleceğe kalıcı kurumsal
                değer katıyoruz.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
                NOVA GROUP, müşterilerine kurumsal yönetim, proje geliştirme ve
                stratejik dönüşüm alanlarında uçtan uca çözümler sunan İstanbul
                merkezli bir danışmanlık ve yönetim grubudur. Deneyimli ekibimizle
                iş ortaklarımızın hedeflerine ölçülebilir adımlarla ulaşmasını
                sağlıyoruz.
              </p>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={IMAGES.aboutBoardroom}
                alt="NOVA GROUP kurumsal yönetim ve strateji toplantı salonu"
                fallbackTitle="NOVA GROUP · Hakkımızda"
                className="aspect-[4/3] w-full rounded-lg border border-line lg:h-full lg:aspect-auto"
              />
            </div>
          </div>

          {/* Metrics Row */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-10 lg:grid-cols-4">
            {COMPANY_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl font-extrabold tabular-nums text-navy-900 sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-ink-muted">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-lg border border-line bg-surface p-8">
              <p className="text-xs font-semibold text-gold-700">01 · Vizyonumuz</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                Öncü ve Güvenilir Marka Olmak
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Faaliyet gösterdiğimiz tüm alanlarda güvenilirliği, analitik
                derinliği ve uygulama kalitesiyle ilk tercih edilen kurumsal çözüm
                ortağı olmak.
              </p>
            </article>

            <article className="rounded-lg border border-line bg-surface p-8">
              <p className="text-xs font-semibold text-gold-700">02 · Misyonumuz</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                Sürdürülebilir Başarı Oluşturmak
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Müşterilerimize yüksek kaliteli yönetim ve strateji hizmetleri
                sunmak, kurumsal dayanıklılığı güçlendirmek ve uzun vadeli,
                şeffaf iş ortaklıkları kurmak.
              </p>
            </article>
          </div>

          {/* Core Principles */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Çalışma İlkelerimiz
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.number}
                  className="rounded-lg border border-line bg-surface p-7"
                >
                  <span className="font-display text-xl font-bold tabular-nums text-gold-600">
                    {principle.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Company Timeline */}
          <div className="mt-16 border-t border-line pt-14">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Gelişim Yolculuğumuz
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {MILESTONES.map((item) => (
                <div
                  key={item.year}
                  className="rounded-lg border border-line bg-surface p-6"
                >
                  <p className="font-display text-2xl font-extrabold tabular-nums text-gold-600">
                    {item.year}
                  </p>
                  <h3 className="mt-3 font-display text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Ekibimizle Tanışın
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Kurumunuza özel ihtiyaçları değerlendirmek için bizimle iletişime
                geçebilirsiniz.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
            >
              <span>Bize Ulaşın</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
