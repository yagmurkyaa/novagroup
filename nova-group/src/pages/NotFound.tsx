import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="font-display text-sm font-bold tabular-nums text-gold-700">
          404 · Sayfa Bulunamadı
        </p>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Aradığınız sayfa mevcut değil.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          Bağlantı taşınmış veya kaldırılmış olabilir. Ana sayfaya dönerek
          hizmetlerimizi ve projelerimizi inceleyebilirsiniz.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Ana Sayfaya Dön</span>
        </Link>
      </div>
    </section>
  );
}
