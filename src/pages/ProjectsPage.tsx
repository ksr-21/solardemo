import { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { SAMPLE_PROJECTS } from '../data/projects';

type ProjectFilter = 'All' | 'Residential' | 'Commercial' | 'Industrial';

const FILTERS: ProjectFilter[] = ['All', 'Residential', 'Commercial', 'Industrial'];

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filtered =
    activeFilter === 'All'
      ? SAMPLE_PROJECTS
      : SAMPLE_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div>
      <section className="bg-[#F8F7F2] border-b border-[#202720]/10 pt-10 pb-14 sm:pt-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Projects & Portfolio', path: '/projects' }]} />
          <p className="text-xs font-medium text-[#C6A15B] mb-3">Portfolio · Sample Reference Projects</p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-tight text-[#202720] max-w-3xl">
            Solar Project Concepts Across Residential, Commercial & Industrial Sites
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525B52] max-w-2xl">
            Every entry below is transparently labelled as a <strong className="font-semibold text-[#202720]">Sample Project</strong> illustrating SUNVERA SOLAR’s engineering scope and system configurations. Replace these placeholders with verified client case studies in <code className="font-[family-name:var(--font-mono)] text-xs bg-white px-1.5 py-0.5">src/data/projects.ts</code> prior to publication.
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-8 inline-flex flex-wrap items-center gap-1 bg-white border border-[#202720]/12 p-1"
          >
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#14532D] text-white'
                    : 'text-[#525B52] hover:text-[#202720]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <Tilt3DCard key={project.id} maxTilt={4} className="h-full">
                <article className="h-full border border-[#202720]/10 bg-white flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-[#F8F7F2] border-b border-[#202720]/8">
                    <SmartImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B52] mb-2">
                        <span className="font-medium text-[#14532D]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>Sample Project</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-[family-name:var(--font-mono)] tabular-nums">{project.capacity}</span>
                      </div>
                      <h2 className="font-[family-name:var(--font-display)] text-xl font-medium text-[#202720]">
                        {project.title}
                      </h2>
                      <p className="text-xs text-[#525B52] mt-1">
                        {project.location} · {project.systemType}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#525B52]">{project.description}</p>
                    </div>

                    <ul className="pt-4 border-t border-[#202720]/10 space-y-1.5 text-xs text-[#525B52]">
                      {project.scopeHighlights.map((highlight) => (
                        <li key={highlight}>• {highlight}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </div>
  );
}
