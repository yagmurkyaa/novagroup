import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { NEWS_ARTICLES, type NewsItem } from '../data/siteData';

export default function News() {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-700">
            NOVA GROUP Gündem
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Haberler ve Duyurular
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Şirketimizden en son gelişmeler, yeni iş birliklerimiz ve kurumsal
            değerlendirme notlarımız.
          </p>
        </div>
      </section>

      {/* News Articles Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {NEWS_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7 transition-colors duration-150 hover:border-gold-500"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                    <span className="font-display font-bold tabular-nums text-gold-600">
                      {article.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold text-ink">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors hover:text-navy-900"
                  >
                    <span>Duyuruyu Oku</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedArticle(null)}
        >
          <article
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface p-7 sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                  <span>{selectedArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
                <h2
                  id="news-modal-title"
                  className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl"
                >
                  {selectedArticle.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Kapat"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:border-navy-900 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-4 border-t border-line pt-6 text-base leading-relaxed text-ink-muted">
              {selectedArticle.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-end border-t border-line pt-5">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="rounded-md bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                Kapat
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
