import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import MediaFrame from '../components/MediaFrame';
import { PROJECTS, type ProjectItem } from '../data/siteData';

const CATEGORIES = [
  'Tümü',
  'Kurumsal Gelişim',
  'Teknoloji',
  'Stratejik Proje',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('Tümü');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'Tümü'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-line bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <p className="text-sm font-semibold text-gold-700">
            Başarılı Çalışmalarımız
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            Projelerimiz
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Farklı sektörlerdeki iş ortaklarımız için kurguladığımız ve ölçülebilir
            sonuçlarla tamamladığımız kurumsal dönüşüm projelerimizi inceleyin.
          </p>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Proje kategorisi filtrele"
            className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-canvas p-1"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                    isSelected
                      ? 'bg-navy-900 text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors duration-150 hover:border-gold-500"
              >
                {project.image ? (
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    fallbackTitle={project.title}
                    className="aspect-[4/3] w-full"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col justify-between bg-navy-900 p-6 text-white">
                    <span className="font-display text-2xl font-bold tabular-nums text-gold-400">
                      {project.number}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-gold-400">
                        {project.client}
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-white">
                        {project.impactMetric}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.duration}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-ink">
                      {project.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-line pt-4">
                    <p className="font-display text-sm font-bold tabular-nums text-navy-900">
                      {project.impactMetric}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors hover:text-navy-900"
                    >
                      <span>Vaka Detayını İncele</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface p-7 sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeProject.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.duration}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl"
                >
                  {activeProject.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Kapat"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:border-navy-900 hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {activeProject.image && (
              <MediaFrame
                src={activeProject.image}
                alt={activeProject.imageAlt ?? activeProject.title}
                fallbackTitle={activeProject.title}
                className="mt-6 aspect-[16/9] w-full rounded-md border border-line"
              />
            )}

            <div className="mt-6 rounded-md bg-navy-900 p-5 text-white">
              <p className="text-xs font-medium text-gold-400">
                Ölçülen İş Sonucu
              </p>
              <p className="mt-1 font-display text-xl font-bold tabular-nums text-white">
                {activeProject.impactMetric}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {activeProject.impactContext}
              </p>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="font-display text-sm font-bold text-ink">
                  Mevcut İhtiyaç
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {activeProject.challenge}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-ink">
                  Uygulanan Çözüm
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {activeProject.solution}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <Link
                to={`/contact?konu=${encodeURIComponent(activeProject.title + ' Benzeri Proje')}`}
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
              >
                <span>Benzer Proje İçin Görüşelim</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
